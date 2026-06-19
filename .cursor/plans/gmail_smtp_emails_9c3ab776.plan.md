---
name: Gmail SMTP emails
overview: Add a reusable server-side email layer using Gmail SMTP (nodemailer) that sends customer confirmation emails (when an address is provided) and owner alert emails on every form submission, without blocking or failing the API response if email delivery fails.
todos:
  - id: email-lib
    content: Add nodemailer + src/lib/email/ (config, transport, send, notify)
    status: completed
  - id: email-templates
    content: Create customer + owner email templates for all 4 lead types
    status: completed
  - id: wire-api-routes
    content: Fire-and-forget notifyLeadSubmission in 4 form API routes after DB insert
    status: completed
  - id: env-docs
    content: Add SMTP + OWNER_NOTIFICATION_EMAIL to .env.example with Gmail App Password notes
    status: completed
  - id: manual-test
    content: Test booking/contact submissions with and without customer email
    status: completed
isProject: false
---

# Gmail SMTP email notifications

## Goal

On every successful form submission (booking, contact, bridal, service inquiry):

1. **Save to Supabase first** (unchanged — already works)
2. **Return 201 to the customer** immediately after DB insert
3. **Send emails asynchronously** — failures are logged only, never rolled back

```mermaid
sequenceDiagram
    participant Customer
    participant ApiRoute
    participant Supabase
    participant EmailService
    participant GmailSMTP
    participant Owner

    Customer->>ApiRoute: POST /api/*
    ApiRoute->>Supabase: INSERT lead
    Supabase-->>ApiRoute: row id
    ApiRoute-->>Customer: 201 success
    ApiRoute->>EmailService: sendLeadEmails (fire-and-forget)
    alt customer provided email
        EmailService->>GmailSMTP: confirmation
        GmailSMTP->>Customer: Appointment Request Received
    end
    EmailService->>GmailSMTP: owner alert
    GmailSMTP->>Owner: New Website Lead
```

## Architecture

### New module: [`src/lib/email/`](src/lib/email/)

| File | Purpose |
|------|---------|
| `config.ts` | Read env vars, `isEmailConfigured()` guard |
| `transport.ts` | Nodemailer transporter (Gmail SMTP, `server-only`) |
| `send.ts` | `sendMail({ to, subject, html, text })` with try/catch + `[email]` logging |
| `notify.ts` | `notifyLeadSubmission({ type, data, referenceId })` — orchestrates both emails |
| `templates/customer-*.ts` | One template per lead type (returns `{ subject, html, text }`) |
| `templates/owner-lead.ts` | Single owner template — inquiry type + all fields as a readable table |

Templates stay **plain TypeScript functions** (no React), using brand name from [`src/data/site.ts`](src/data/site.ts).

### Dependency

Add **`nodemailer`** (+ `@types/nodemailer` dev) to [`package.json`](package.json).

### Environment variables

Add to [`.env.example`](.env.example) (and set in Vercel / `.env.local`):

```env
# Gmail SMTP (use a Google App Password, not your login password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM=Luxe Studio <your-gmail@gmail.com>

# Where owner/staff lead alerts are sent
OWNER_NOTIFICATION_EMAIL=8805348821-owner@gmail.com
```

- If SMTP vars are missing, email sending is **skipped** with a single server log — forms still work (good for local dev).
- **Gmail setup:** Google Account → Security → 2-Step Verification → App Passwords → generate password for "Mail".

### Hook points (4 API routes)

After successful DB insert in each handler, call notifications without awaiting in the request critical path:

```typescript
void notifyLeadSubmission({ type: "appointment", data, referenceId: row.id }).catch(
  (err) => console.error("[email] notify failed:", err)
);
```

Files to update:

- [`src/app/api/appointments/route.ts`](src/app/api/appointments/route.ts)
- [`src/app/api/contact/route.ts`](src/app/api/contact/route.ts)
- [`src/app/api/bridal-inquiries/route.ts`](src/app/api/bridal-inquiries/route.ts)
- [`src/app/api/service-inquiries/route.ts`](src/app/api/service-inquiries/route.ts)

Pass resolved service/package names into templates (same as admin dashboard does) so owner emails are human-readable.

## Email content

### Customer confirmation (only if email provided)

| Lead type | Subject |
|-----------|---------|
| Booking | `Appointment Request Received — Luxe Studio` |
| Contact | `We received your message — Luxe Studio` |
| Bridal | `Bridal inquiry received — Luxe Studio` |
| Service | `Service inquiry received — Luxe Studio` |

**Booking body** includes: customer name, service name, preferred date/time, short note that the salon will confirm via phone/WhatsApp within 2 hours.

Other types include name + relevant fields (service interest, wedding date, package, message, etc.).

### Owner alert (every submission)

- **Subject:** `New Website Lead — [Booking | Contact | Bridal | Service Inquiry]`
- **Body:** inquiry type, reference ID (first 8 chars), timestamp (IST), all submitted fields, link to `/admin` for follow-up

## Error handling and constraints

- Email errors **never** change the HTTP response after DB success.
- Log failures with lead type + reference id for debugging.
- No retry queue in v1 (keeps scope small; can add later if deliverability is an issue).
- **Gmail limits:** ~500 emails/day on personal Gmail; fine for a salon site. Note in env docs that Google Workspace is better at scale.

## What stays unchanged

- Form UI and validation — email remains optional on forms.
- Admin dashboard status updates — no email on status change in v1 (can add later if requested).
- No new database tables or migrations.

## Verification

1. Set SMTP env vars with a Gmail App Password.
2. Submit a booking **with** email → customer receives confirmation, owner receives alert.
3. Submit a contact form **without** email → owner alert only, form still succeeds.
4. Break `SMTP_PASS` temporarily → form still returns 201, error appears in server logs only.
