export default function RootLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-page">
      <div className="flex flex-col items-center gap-4">
        <span className="relative flex h-10 w-10 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-gold-500/20" />
          <span className="size-3 rounded-full gold-gradient" />
        </span>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-fg-subtle">Memuat Excode</p>
      </div>
    </div>
  );
}
