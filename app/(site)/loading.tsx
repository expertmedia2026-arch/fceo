export default function SiteLoading() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-[rgb(3,158,29)]/25 border-t-[rgb(3,158,29)] animate-spin" />
        <p className="text-sm text-black/50">Loading...</p>
      </div>
    </div>
  );
}
