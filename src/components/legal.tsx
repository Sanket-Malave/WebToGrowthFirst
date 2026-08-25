export function Legal({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <article className="container-page max-w-3xl py-16">
      <p className="text-xs uppercase tracking-widest text-muted">Updated {updated}</p>
      <h1 className="display mt-3 text-4xl md:text-5xl">{title}</h1>
      <div className="mt-8 space-y-4 text-[15px] leading-7 text-muted">{children}</div>
    </article>
  );
}
