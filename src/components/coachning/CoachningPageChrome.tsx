import type { ReactNode } from "react";

type CoachningPageChromeProps = {
  children: ReactNode;
};

export function CoachningPageChrome({ children }: CoachningPageChromeProps) {
  return (
    <main className="min-h-screen bg-slate-50 flex justify-center py-10 px-4 sm:px-6">
      <div className="w-full max-w-2xl space-y-6">{children}</div>
    </main>
  );
}
