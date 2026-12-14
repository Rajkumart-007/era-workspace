import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Perspectives on architectural workspace design, productivity, and building from Salem at ERA Workspace.",
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Journal & Insights"
        title="Perspectives on space, focus, and modern work."
        description="Notes on architectural workplace design, team productivity, and the growing business ecosystem in Salem."
        breadcrumbs={[{ label: "Blogs" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <BlogExplorer />
        </div>
      </section>
    </main>
  );
}
