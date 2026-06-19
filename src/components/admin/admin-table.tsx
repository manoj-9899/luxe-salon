export function AdminTable({
  headers,
  children,
  minWidth = 720,
}: {
  headers: string[];
  children: React.ReactNode;
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full text-left text-sm"
        style={{ minWidth }}
      >
        <thead className="bg-warm-100/50 text-[10px] uppercase tracking-widest text-warm-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="p-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
