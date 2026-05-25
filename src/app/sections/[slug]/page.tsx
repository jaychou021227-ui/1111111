import { notFound } from "next/navigation";
import { SectionDetail } from "@/components/section-detail";
import { getSection, sections } from "@/lib/site-data";

export function generateStaticParams() {
  return sections.map((section) => ({ slug: section.slug }));
}

export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const section = getSection(slug);

  if (!section) {
    notFound();
  }

  return <SectionDetail section={section} />;
}
