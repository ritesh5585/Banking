ALTER TABLE users DROP CONSTRAINT users_email_key;
ALTER TABLE transfers
ALTER COLUMN idempotency_key
SET NOT NULL;
ALTER TABLE ledger_entries
ADD CONSTRAINT ledger_transfer_type_chk CHECK (
        (type IN ('transfer_in', 'transfer_out')) = (transfer_id IS NOT NULL)
    );
COMMENT ON COLUMN accounts.balance IS 'in paise';