export default function AccountHomePage() {
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl text-warm-900 mb-3">Customer account</h1>
      <p className="text-sm text-warm-muted leading-relaxed">
        Booking history and profile settings will arrive in a future phase. Authentication and role
        protection are active — you reached this page with a{" "}
        <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">customer</code> profile.
      </p>
    </div>
  );
}
