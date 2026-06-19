export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl text-warm-900">{title}</h1>
        {description && (
          <p className="text-sm text-warm-muted mt-2 max-w-2xl">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
