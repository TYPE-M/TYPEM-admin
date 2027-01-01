const ICONS = {
  edit: "M4 20H8L19 9L15 5L4 16V20Z",
  trash: "M6 7L7 20H17L18 7M4 7H20M9 7V4H15V7",
  plus: "M12 5V19M5 12H19",
  search:
    "M16 16L20 20M18 11C18 14.87 14.87 18 11 18C7.13 18 4 14.87 4 11C4 7.13 7.13 4 11 4C14.87 4 18 7.13 18 11Z",
  "chevron-down": "M5 9L12 16L19 9",
  "arrow-up": "M12 20V4M5 11L12 4L19 11",
  "arrow-down": "M12 4V20M5 13L12 20L19 13",
  test: "M8 5.5H5V20H19V5.5H16M9 13L11 15L15 11M8 4H16V7H8V4Z",
  book: "M5 18C5 18.53 5.21 19.04 5.59 19.41C5.96 19.79 6.47 20 7 20H19V6C19 5.47 18.79 4.96 18.41 4.59C18.04 4.21 17.53 4 17 4H5V18ZM5 18C5 17.47 5.21 16.96 5.59 16.59C5.96 16.21 6.47 16 7 16H19",
  map: "M6 4V20M6 5H17L14.5 9L17 13H6",
  user: "M5 20C6 16 9 15 12 15C15 15 18 16 19 20M12 12C13.0609 12 14.0783 11.5786 14.8284 10.8284C15.5786 10.0783 16 9.06087 16 8C16 6.93913 15.5786 5.92172 14.8284 5.17157C14.0783 4.42143 13.0609 4 12 4C10.9391 4 9.92172 4.42143 9.17157 5.17157C8.42143 5.92172 8 6.93913 8 8C8 9.06087 8.42143 10.0783 9.17157 10.8284C9.92172 11.5786 10.9391 12 12 12Z",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      width={`${size / 16}rem`}
      height={`${size / 16}rem`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className ?? ""}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
