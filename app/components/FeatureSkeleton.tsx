export default function FeatureSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 p-6">
      <div className="h-10 w-10 rounded-full bg-slate-200" />
      <div className="mt-5 h-5 w-2/3 rounded bg-slate-200" />
      <div className="mt-4 h-4 w-full rounded bg-slate-200" />
      <div className="mt-2 h-4 w-5/6 rounded bg-slate-200" />
    </div>
  );
}