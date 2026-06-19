import Link from "next/link";

const SUPABASE_API_URL =
  "https://supabase.com/dashboard/project/bnvzxwfpfzjppooiokob/settings/api";

export function AdminSetupRequired({
  adminSeeded = false,
}: {
  adminSeeded?: boolean;
}) {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl text-warm-900 mb-3">Setup required</h1>
      <p className="text-sm text-warm-muted leading-relaxed mb-6">
        Admin login uses Supabase Auth. Complete the steps below, then restart{" "}
        <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run dev</code>.
      </p>

      <ol className="space-y-4 text-sm text-warm-700">
        <li className="flex gap-3">
          <span className="font-semibold text-warm-900 shrink-0">1.</span>
          <div>
            <p className="font-medium text-warm-900">Add your Supabase anon key</p>
            <p className="mt-1 text-warm-muted leading-relaxed">
              Open{" "}
              <a
                href={SUPABASE_API_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-text underline"
              >
                Supabase → Settings → API
              </a>
              , copy the <strong>anon public</strong> key (not service_role), and set it in{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">.env.local</code>:
            </p>
            <pre className="mt-2 text-xs bg-warm-100 p-3 rounded overflow-x-auto">
              NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
            </pre>
            <p className="mt-2 text-warm-muted">
              Or run:{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">
                node scripts/set-anon-key.mjs &lt;your-anon-key&gt;
              </code>
            </p>
          </div>
        </li>

        <li className="flex gap-3">
          <span className="font-semibold text-warm-900 shrink-0">2.</span>
          <div>
            <p className="font-medium text-warm-900">Restart the dev server</p>
            <p className="mt-1 text-warm-muted">
              Stop <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run dev</code>{" "}
              and start it again so the new env var loads.
            </p>
          </div>
        </li>

        <li className="flex gap-3">
          <span className="font-semibold text-warm-900 shrink-0">3.</span>
          <div>
            <p className="font-medium text-warm-900">Sign in</p>
            <p className="mt-1 text-warm-muted">
              <Link href="/auth/login?next=/admin" className="text-gold-text underline">
                Open the login page
              </Link>{" "}
              and use the email/password from{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">ADMIN_EMAIL</code> /{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">
                ADMIN_INITIAL_PASSWORD
              </code>{" "}
              in <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">.env.local</code>.
            </p>
            {adminSeeded ? (
              <p className="mt-2 text-xs text-emerald-700">
                Admin user is already created — you only need the anon key and a restart.
              </p>
            ) : (
              <p className="mt-2 text-warm-muted">
                First time? Run{" "}
                <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">
                  npm run db:seed-admin
                </code>{" "}
                after setting the anon key.
              </p>
            )}
          </div>
        </li>
      </ol>
    </div>
  );
}
