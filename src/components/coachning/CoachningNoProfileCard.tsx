import Link from "next/link";

export function CoachningNoProfileCard() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-6 text-sm text-amber-950">
      <p className="font-medium">Ingen färdig profil hittades.</p>
      <p className="mt-2 text-amber-900/90">
        Genomför kartläggningen till och med rapporten först. Dina svar sparas i webbläsaren.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex px-4 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-slate-900"
      >
        Gå till kartläggningen
      </Link>
    </div>
  );
}
