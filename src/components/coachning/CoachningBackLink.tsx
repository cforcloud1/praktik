import Link from "next/link";

export function CoachningBackLink() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href="/"
        className="text-sm font-medium text-slate-600 hover:text-slate-900 w-fit"
      >
        ← Tillbaka till rapporten
      </Link>
    </div>
  );
}
