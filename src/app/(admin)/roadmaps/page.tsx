import { Suspense } from "react";
import type { Metadata } from "next";
import { RoadmapSection } from "@/features/roadmaps/roadmap-section";
import { RoadmapSkeleton } from "@/features/roadmaps/roadmap-skeleton";

export const metadata: Metadata = { title: "로드맵" };

export default function RoadmapsPage() {
  return (
    <Suspense fallback={<RoadmapSkeleton />}>
      <RoadmapSection />
    </Suspense>
  );
}
