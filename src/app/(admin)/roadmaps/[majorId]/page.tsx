import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import {
  ROADMAP_HEADER,
  RoadmapSection,
} from "@/features/roadmaps/roadmap-section";

export const metadata: Metadata = { title: "로드맵" };

type Props = PageProps<"/roadmaps/[majorId]">;

export default function RoadmapPage({ params }: Props) {
  return (
    <Suspense fallback={<PageHeader {...ROADMAP_HEADER} />}>
      <SelectedRoadmap params={params} />
    </Suspense>
  );
}

async function SelectedRoadmap({ params }: Pick<Props, "params">) {
  return <RoadmapSection majorId={(await params).majorId} />;
}
