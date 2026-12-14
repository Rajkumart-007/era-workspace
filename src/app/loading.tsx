export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading ERA Workspace"
      className="flex min-h-screen items-center justify-center bg-[#F5F1E8] px-5"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#171717]/15 border-t-[#B99A5B]" />
        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#171717]/65">
          ERA Workspace
        </p>
      </div>
    </div>
  );
}
