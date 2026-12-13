# TaskTandem

TaskTandem is a Next.js 15, React 19, TypeScript and Tailwind starter for a student peer-support marketplace based in Greater Noida. It is explicit about which marketplace operations are not yet live.

## Included

- Responsive public homepage and pages for services, experts, how it works, expert recruitment, about, contact and legal policies.
- Supabase Auth signup with email verification, sign in, reset email, callback and sign out.
- Student dashboard and validated service-request submission.
- Role-checked dashboard routes, normalized PostgreSQL schema and RLS policies.
- Academic integrity messaging; no fabricated expert profiles, reviews, payment states or earnings.

## Not launch-ready yet

Expert application/review UI, quotes and expert selection, order transition APIs, private file upload/signed URLs, messaging UI, notification/email delivery, support/dispute workflows, audit-logged admin operations, Razorpay/Cashfree integration/webhook verification, payouts, analytics and automated tests still need implementation. Those features are not shown as working. No payment success is simulated.

## Run locally

1. Install Node.js 20.9+ and PostgreSQL/Supabase.
2. Copy `.env.example` to `.env.local`; configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `APP_URL`.
3. Apply `supabase/migrations/202612110001_initial_schema.sql` using Supabase CLI or SQL editor.
4. Configure Auth site URL and allowed `${APP_URL}/auth/callback` redirect; enable email verification and set up SMTP before production.
5. Run `npm install`, then `npm run dev`.

`SUPABASE_SERVICE_ROLE_KEY` must remain server-only and is not needed by the current app. Never prefix it with `NEXT_PUBLIC_`.

## Connect to GitHub and Vercel

1. Create an empty GitHub repository (do not add a README, license, or gitignore; those already exist here).
2. In a terminal opened at this project folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Prepare TaskTandem for deployment"
   git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In Vercel, choose **Add New → Project**, import that GitHub repository and keep the detected Next.js framework and project root (`./`). The included `vercel.json` selects the npm install and build commands.
4. In Vercel Project Settings → Environment Variables, add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `APP_URL` for Preview and Production. Configure Supabase Auth redirect URLs for the Vercel domain and apply the SQL migration before using account features.
5. Deploy. Vercel will build on each push and create preview deployments for pull requests. The GitHub Actions workflow also checks the typecheck and production build.

If you already have a repository, use its existing remote instead of `git remote add`. If GitHub reports that the remote contains commits, fetch and reconcile those changes before pushing; do not force-push over existing work.

This project is prepared for GitHub and Vercel. A local production build requires Node.js and npm.

## Database ER diagram

```mermaid
erDiagram
  profiles ||--o{ service_requests : creates
  service_categories ||--o{ service_requests : classifies
  profiles ||--o| expert_profiles : applies
  expert_profiles }o--o{ skills : offers
  service_requests ||--o{ request_attachments : includes
  service_requests ||--o{ quotations : receives
  expert_profiles ||--o{ quotations : submits
  quotations ||--o| orders : selected_for
  orders ||--o{ order_history : records
  orders ||--o| conversations : has
  conversations ||--o{ messages : contains
  orders ||--o{ payments : charged_by
  payments ||--o{ refunds : may_have
  orders ||--o| commissions : calculate
  expert_profiles ||--o{ payouts : receives
  orders ||--o| reviews : reviewed
  profiles ||--o{ notifications : receives
  profiles ||--o{ support_tickets : opens
  orders ||--o| disputes : may_have
```

The migration contains the full schema, constraints, indexes, role guard and table RLS. Create a private Storage bucket named `request-files`; enforce UUID-prefixed owner paths and verify request participation in object policies before enabling uploads. Keep expert verification files private.

## Security and roles

Signup always sets the database role to `student`; submitted signup metadata cannot grant admin. Expert applicants require review. For the initial admin, verify identity out-of-band and use an audited owner SQL operation. Never expose the service key to a browser. Validate the migration and RLS in staging and add rate limits before launch.

The database blocks role changes by non-admins. Future admin workflows must perform server-side identity checks and append audit records. A service-role client bypasses RLS, so each privileged server action must authorize independently.

## Payments

The schema includes provider references, but no payment gateway calls are implemented. Before enabling a gateway, create provider orders on the server, verify checkout and webhook signatures, enforce idempotency and reconcile provider events. Keep test mode until settlement arrangements, KYC, taxes, refund handling and legal requirements are reviewed. Schema commission default is 18%; an admin configuration workflow remains to be built.

## Legal and privacy review

Policy pages are draft templates, not legal advice or approved terms. Have Indian counsel review DPDP Act/Rules applicability, notices/consent, retention and deletion, grievance handling, consumer and marketplace requirements, GST/TDS and payment settlement. Configure backups, monitoring, rate limiting and incident response.

## Commands and deployment

- `npm run dev` — development server
- `npm run build` — production build
- `npm run typecheck` — TypeScript check
- `npm test` — Vitest (tests still need to be authored)

Deployment target is Vercel. Configure a production Supabase project, environment variables, custom domain, auth callbacks and SMTP. Test schema migration, RLS, permissions and legal/policy flows before inviting users.

