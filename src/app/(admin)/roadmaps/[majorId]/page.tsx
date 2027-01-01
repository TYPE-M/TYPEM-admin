import { Suspense } from "react";
import type { Metadata } from "next";
import { RoadmapSection } from "@/features/roadmaps/roadmap-section";
import { RoadmapSkeleton } from "@/features/roadmaps/roadmap-skeleton";

export const metadata: Metadata = { title: "로드맵" };

type Props = PageProps<"/roadmaps/[majorId]">;

export default function RoadmapPage({ params }: Props) {
  return (
    <Suspense fallback={<RoadmapSkeleton />}>
      <SelectedRoadmap params={params} />
    </Suspense>
  );
}

async function SelectedRoadmap({ params }: Pick<Props, "params">) {
  return <RoadmapSection majorId={(await params).majorId} />;
}
