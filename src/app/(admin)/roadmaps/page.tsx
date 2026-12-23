import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import {
  ROADMAP_HEADER,
  RoadmapSection,
} from "@/features/roadmaps/roadmap-section";

export const metadata: Metadata = { title: "로드맵" };

export default function RoadmapsPage() {
  return (
    <Suspense fallback={<PageHeader {...ROADMAP_HEADER} />}>
      <RoadmapSection />
    </Suspense>
  );
}
