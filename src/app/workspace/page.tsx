import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WorkspaceExplorer from "@/components/WorkspaceExplorer";

export const metadata: Metadata = {
  title: "Workspace",
  description:
    "Explore private offices, managed offices, dedicated desks, coworking, and enterprise suites at ERA Workspace.",
};

export default async function WorkspacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Workspaces"
        title="Thoughtfully crafted spaces for every stage of work."
        description="Filter by workspace category or search specific requirements to explore our private offices, managed suites, dedicated desks, and flexible passes."
        breadcrumbs={[{ label: "Workspace" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <WorkspaceExplorer initialCategory={params.category} />
        </div>
      </section>
    </main>
  );
}
