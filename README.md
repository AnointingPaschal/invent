# Equipment Rental Management Dashboard

Production-oriented Next.js admin dashboard for equipment rental inventory, worker management, task dispatch, damage reports, and internal operations.

## Database

This project is configured for Supabase Postgres, which works well with free Vercel because it does not use Vercel storage services.

1. Create a free Supabase project.
2. Open the Supabase SQL editor.
3. Run [`database/supabase.sql`](database/supabase.sql).
4. Optional but recommended for test data: run [`database/seed.sql`](database/seed.sql) after the schema.
5. Add these environment variables in Vercel:

```bash
NEXT_PUBLIC_API_BASE_URL=/api
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
AUTH_TOKEN_SECRET=replace-with-a-long-random-secret
```

## Create First Admin

Generate a password hash:

```bash
npm run hash-password -- your-secure-password
```

Insert the first admin in Supabase SQL editor:

```sql
insert into admin_users (name, email, password_hash, role)
values ('Admin User', 'admin@example.com', 'PASTE_HASH_HERE', 'System Admin');
```

## Local Development

```bash
npm install
npm run dev
```

## Inventory Deduction

When an admin creates a delivery task, the API calls the `create_delivery_task` Postgres function. It creates the task, stores assigned inventory line items, and deducts assigned quantities from `inventory_items.available_qty`.

## Worker Portal

Workers use a separate portal at `/worker/login`. The seeded worker password is:

```bash
Worker123!
```
