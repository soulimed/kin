"""Create profiles table and add username_normalized to users.

Revision ID: 002
Revises: 001
Create Date: 2026-12-26

Adds username_normalized to users for DB-level case-insensitive
uniqueness (PostgreSQL enforced).  Creates the profiles table for
owner-only profile data (bio, avatar, completion state).  Backfills
username_normalized from existing usernames and creates a profile row
for every existing user.
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "002"
down_revision: str = "001"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("username_normalized", sa.String(30), nullable=True),
    )

    users = sa.table(
        "users",
        sa.column("id", sa.Uuid()),
        sa.column("username", sa.String(30)),
        sa.column("username_normalized", sa.String(30)),
    )
    op.execute(
        users.update().values(username_normalized=sa.func.lower(users.c.username))
    )

    op.alter_column("users", "username_normalized", nullable=False)
    op.create_unique_constraint(
        "uq_users_username_normalized", "users", ["username_normalized"]
    )
    op.create_index(
        "ix_users_username_normalized", "users", ["username_normalized"], unique=True
    )

    op.create_table(
        "profiles",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "user_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            unique=True,
            nullable=False,
            index=True,
        ),
        sa.Column("bio", sa.String(300), nullable=True),
        sa.Column("avatar_url", sa.String(512), nullable=True),
        sa.Column("profile_completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("edit_count", sa.Integer(), server_default="0"),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
        ),
    )

    conn = op.get_bind()
    existing_users = conn.execute(sa.text("SELECT id FROM users"))
    profiles = sa.table(
        "profiles",
        sa.column("id", sa.Uuid()),
        sa.column("user_id", sa.Uuid()),
        sa.column("edit_count", sa.Integer()),
    )
    import uuid as _uuid

    for row in existing_users:
        op.execute(
            profiles.insert().values(
                id=_uuid.uuid4(),
                user_id=row[0],
                edit_count=0,
            )
        )


def downgrade() -> None:
    op.drop_table("profiles")
    op.drop_index("ix_users_username_normalized", table_name="users")
    op.drop_constraint("uq_users_username_normalized", "users", type_="unique")
    op.drop_column("users", "username_normalized")
