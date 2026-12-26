"""006 — Alpha hardening: verification, payments, pending follow unique index.

1. Deduplicate existing pending follow_requests (keep oldest per pair).
2. Create partial unique index on pending (requester_id, target_id).
3. Create identity_verifications table.
4. Create payment_orders table.
"""

import sqlalchemy as sa
from alembic import op

revision = "006"
down_revision = "005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # --- Deduplicate pending follow requests before unique index ---
    # Keep the oldest row per (requester_id, target_id) where status='pending'.
    # Dialect-portable: mark extras as withdrawn.
    conn = op.get_bind()
    duplicates = conn.execute(
        sa.text(
            """
            SELECT id FROM follow_requests fr
            WHERE status = 'pending'
              AND EXISTS (
                SELECT 1 FROM follow_requests older
                WHERE older.requester_id = fr.requester_id
                  AND older.target_id = fr.target_id
                  AND older.status = 'pending'
                  AND (
                    older.created_at < fr.created_at
                    OR (older.created_at = fr.created_at AND older.id < fr.id)
                  )
              )
            """
        )
    ).fetchall()
    for (dup_id,) in duplicates:
        conn.execute(
            sa.text(
                "UPDATE follow_requests SET status = 'withdrawn', "
                "resolved_at = CURRENT_TIMESTAMP WHERE id = :id"
            ),
            {"id": dup_id},
        )

    op.create_index(
        "uq_follow_requests_pending_pair",
        "follow_requests",
        ["requester_id", "target_id"],
        unique=True,
        postgresql_where=sa.text("status = 'pending'"),
        sqlite_where=sa.text("status = 'pending'"),
    )

    op.create_table(
        "identity_verifications",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "user_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
            unique=True,
        ),
        sa.Column("status", sa.String(20), nullable=False, server_default="pending"),
        sa.Column("provider", sa.String(64), nullable=True),
        sa.Column("provider_reference", sa.String(256), nullable=True),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=True),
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
        sa.CheckConstraint(
            "status IN ('pending', 'approved', 'rejected', 'expired')",
            name="ck_identity_verifications_status",
        ),
    )
    op.create_index(
        "ix_identity_verifications_user_id", "identity_verifications", ["user_id"]
    )

    op.create_table(
        "payment_orders",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column(
            "buyer_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "seller_id",
            sa.Uuid(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("amount_cents", sa.Integer(), nullable=False),
        sa.Column("currency", sa.String(3), nullable=False, server_default="USD"),
        sa.Column("status", sa.String(32), nullable=False, server_default="draft"),
        sa.Column("provider", sa.String(64), nullable=True),
        sa.Column("provider_payment_id", sa.String(256), nullable=True),
        sa.Column("provider_confirmed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("item_title", sa.String(200), nullable=False, server_default=""),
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
        sa.CheckConstraint(
            "status IN ('draft', 'pending_payment', 'paid', 'escrow_held', "
            "'cancelled', 'failed')",
            name="ck_payment_orders_status",
        ),
    )
    op.create_index("ix_payment_orders_buyer_id", "payment_orders", ["buyer_id"])
    op.create_index("ix_payment_orders_seller_id", "payment_orders", ["seller_id"])


def downgrade() -> None:
    op.drop_table("payment_orders")
    op.drop_table("identity_verifications")
    op.drop_index(
        "uq_follow_requests_pending_pair",
        table_name="follow_requests",
    )
