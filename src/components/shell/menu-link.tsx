"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icon";

export function MenuLink({
  href,
  icon,
  label,
  count,
}: {
  href: string;
  icon: IconName;
  label: string;
  count?: ReactNode;
}) {
  const pathname = usePathname();
  const selected = pathname === href || pathname.startsWith(`${href}/`);

  if (selected) {
    return (
      <Link
        href={href}
        aria-current="page"
        className="flex items-center gap-3.5 rounded-md border border-[rgb(47_99_156/0.24)] bg-menu-selected px-3.5 py-2.5 text-label-l shadow-menu"
      >
        <Icon name={icon} size={22} className="text-brand" />
        <span className="flex-1">{label}</span>
        {count}
      </Link>
    );
  }

  // 마우스를 올리면 안쪽 상자만 밀려나온다. 링크 자리는 그대로라 마우스가 벗어나지 않는다.
  return (
    <Link href={href} className="group block rounded-md text-body-m">
      <span className="relative flex items-center gap-3.5 px-3.5 py-2.5 transition-[translate] duration-450 ease-gentle before:absolute before:inset-0 before:-z-10 before:rounded-md before:border before:border-[rgb(150_166_188/0.45)] before:bg-menu-hover before:opacity-0 before:shadow-menu before:transition-opacity before:duration-200 group-hover:before:opacity-100 motion-reduce:transition-none lg:group-hover:translate-x-[30px]">
        <Icon name={icon} size={22} />
        <span className="flex-1">{label}</span>
        {count}
      </span>
    </Link>
  );
}
