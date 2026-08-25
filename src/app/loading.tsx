export default function Loading() {
  return (
    <div className="container-page animate-pulse py-20" aria-busy="true" aria-label="Loading">
      <div className="mx-auto h-10 w-2/3 rounded-full bg-fg/10" />
      <div className="mx-auto mt-4 h-4 w-1/2 rounded-full bg-fg/10" />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="h-40 rounded-3xl bg-fg/10" />
        <div className="h-40 rounded-3xl bg-fg/10" />
        <div className="h-40 rounded-3xl bg-fg/10" />
      </div>
    </div>
  );
}
