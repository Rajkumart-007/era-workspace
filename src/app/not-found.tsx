import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F1E8] px-5 py-32 text-[#171717]">
      <div className="max-w-lg rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-8 text-center shadow-[0_14px_40px_rgba(23,23,23,0.05)] sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#F5F1E8] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/75">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
          404 · Page Not Found
        </span>
        <h1 className="mt-5 text-[2rem] font-semibold tracking-[-0.03em] text-[#171717] sm:text-[2.4rem]">
          This space couldn&apos;t be found.
        </h1>
        <p className="mt-3 text-[15px] leading-[1.65] text-[#171717]/75">
          The page you are looking for may have moved or is no longer available.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-6 py-3 text-[13px] font-semibold text-[#171717]"
          >
            <span>Explore Workspaces</span>
            <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
