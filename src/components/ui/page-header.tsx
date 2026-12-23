export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="flex flex-col gap-1.5">
      <h1 className="text-heading-3 sm:text-heading-2">{title}</h1>
      <p className="text-body-s text-body sm:text-body-l">{description}</p>
    </header>
  );
}
