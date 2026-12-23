"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { AdminMajor, Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";

type ListedMajor = Pick<AdminMajor, "majorId" | "name" | "track" | "updatedAt">;

const TRACKS: { track: Track; label: string }[] = [
  { track: "GENERAL", label: "일반 전공" },
  { track: "SKILL", label: "기능반" },
];

export function MajorList({ majors }: { majors: ListedMajor[] }) {
  const selectedId = useSelectedLayoutSegment();
  return (
    <nav
      aria-label="전공"
      // 좁은 화면에서는 고칠 전공을 고르면 목록 대신 수정 화면만 보여준다.
      className={`flex-col gap-6 ${selectedId ? "hidden lg:flex" : "flex"}`}
    >
      {TRACKS.map(({ track, label }) => (
        <section
          key={track}
          className="flex flex-col gap-5 rounded-lg border border-default bg-surface p-5 shadow-card sm:p-8"
        >
          <h2 className="text-title-m">{label}</h2>
          <ul className="flex flex-col gap-1">
            {majors
              .filter((major) => major.track === track)
              .map((major) => (
                <li key={major.majorId}>
                  <MajorItem
                    major={major}
                    selected={major.majorId === selectedId}
                  />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}

function MajorItem({
  major,
  selected,
}: {
  major: ListedMajor;
  selected: boolean;
}) {
  return (
    <Link
      href={ROUTES.major(major.majorId)}
      aria-current={selected ? "page" : undefined}
      className={`flex items-center justify-between gap-4 rounded-md border px-4 py-3 ${
        selected
          ? "border-brand bg-subtle text-label-l"
          : "border-transparent text-body-m hover:bg-subtle"
      }`}
    >
      {major.name}
      <span className="shrink-0 text-caption-m text-body">
        {selected ? "수정 중" : formatDate(major.updatedAt)}
      </span>
    </Link>
  );
}

/** 2026-12-20T09:30:00 → 2026.12.20 */
function formatDate(dateTime: string): string {
  return dateTime.slice(0, 10).replaceAll("-", ".");
}
