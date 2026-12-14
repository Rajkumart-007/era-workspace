import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative border-b border-[#171717]/10 bg-[#FAF8F3] pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-[760px]">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#171717]/10 bg-[#F5F1E8] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/75">
              {eyebrow}
            </span>
          </div>
          <h1 className="text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-[3rem] lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-[640px] text-[15px] leading-[1.7] text-[#171717]/75 sm:text-[17px]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
