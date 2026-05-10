export function CoachningTeamAccordion() {
  return (
    <>
      <details className="group rounded-xl border border-slate-200 bg-slate-50/50 text-sm">
        <summary className="cursor-pointer list-none px-5 py-4 font-medium text-slate-800 flex items-center justify-between gap-2 [&::-webkit-details-marker]:hidden">
          Team, spänningar och framtida stöd
          <span className="text-slate-400 text-xs group-open:rotate-180 transition-transform">▼</span>
        </summary>
        <div className="px-5 pb-5 pt-0 space-y-3 text-slate-600 border-t border-slate-100">
          <p>
            Om din profil skiljer sig från teamets (t.ex. trygghet och relation medan många driver på
            tempo och leverans) kan bra samtal handla om hur det känns — inte om vem som har
            &quot;rätt&quot;.
          </p>
          <p className="text-slate-700 bg-white rounded-lg border border-slate-100 px-3 py-2">
            Exempel: &quot;Hur påverkar teamets tempo din känsla av trygghet och harmoni?&quot;
          </p>
          <p>
            Senare kan verktyget ge kortare teaminsikter och förslag till samtal eller workshop — med
            människa i loopen.
          </p>
        </div>
      </details>

      <p className="text-xs text-slate-500 text-center pb-4">
        Mål, markerade värderingar och dina svar sparas tillsammans med din kartläggning i den här
        webbläsaren. Använd Word- eller PDF-exporten ovan om du vill arkivera utanför sidan.
      </p>
    </>
  );
}
