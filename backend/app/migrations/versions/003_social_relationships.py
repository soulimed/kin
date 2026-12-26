"""003 — Social relationships: follows, follow requests, blocks, is_private.

Adds is_private to users (default TRUE, privacy-first).
Creates follows, follow_requests, and blocks tables.
Backfills existing users to is_private = TRUE.
"""

import sqlalchemy as sa
from alembic import op

revision = "003"
down_revision = "002"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("users", sa.Column("is_private", sa.Boolean(), nullable=True))

    users = sa.table(
        "users",
        sa.column("id", sa.Uuid()),
        sa.column("is_private", sa.Boolean()),
    )
    op.execute(users.update().values(is_private=True))

    op.alter_column("users", "is_private", nullable=False)

    op.create_table(
        "follows",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "follower_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "followed_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
        ),
        sa.UniqueConstraint("follower_id", "followed_id", name="uq_follows_pair"),
        sa.CheckConstraint("follower_id != followed_id", name="ck_follows_no_self"),
    )
    op.create_index("ix_follows_follower_id", "follows", ["follower_id"])
    op.create_index("ix_follows_followed_id", "follows", ["followed_id"])

    op.create_table(
        "follow_requests",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "requester_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "target_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("status", sa.String(20), nullable=False, server_default="pending"),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
        ),
        sa.Column("resolved_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "requester_id != target_id", name="ck_follow_requests_no_self"
        ),
        sa.CheckConstraint(
            "status IN ('pending', 'accepted', 'denied', 'withdrawn', 'cancelled_by_block')",
            name="ck_follow_requests_status",
        ),
    )
    op.create_index(
        "ix_follow_requests_requester_id", "follow_requests", ["requester_id"]
    )
    op.create_index("ix_follow_requests_target_id", "follow_requests", ["target_id"])

    op.create_table(
        "blocks",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "blocker_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "blocked_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
        ),
        sa.UniqueConstraint("blocker_id", "blocked_id", name="uq_blocks_pair"),
        sa.CheckConstraint("blocker_id != blocked_id", name="ck_blocks_no_self"),
    )
    op.create_index("ix_blocks_blocker_id", "blocks", ["blocker_id"])
    op.create_index("ix_blocks_blocked_id", "blocks", ["blocked_id"])


def downgrade() -> None:
    op.drop_table("blocks")
    op.drop_table("follow_requests")
    op.drop_table("follows")
    op.drop_column("users", "is_private")
