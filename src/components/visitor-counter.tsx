import { useEffect, useState } from "react";

const storageKey = "portfolio-visit-id";
const formatVisits = new Intl.NumberFormat("en-US");

export function VisitorCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function recordVisit() {
      try {
        let visitId = sessionStorage.getItem(storageKey);
        if (!visitId) {
          visitId = crypto.randomUUID();
          sessionStorage.setItem(storageKey, visitId);
        }

        const response = await fetch("/api/visits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitId }),
          signal: controller.signal,
        });
        if (!response.ok) return;

        const { visits } = await response.json();
        if (!controller.signal.aborted && Number.isSafeInteger(visits) && visits > 0) {
          setVisits(visits);
        }
      } catch {
        // The counter is optional when storage or the API is unavailable.
      }
    }

    void recordVisit();
    return () => controller.abort();
  }, []);

  return (
    <p role="status" className={visits === null ? "sr-only" : "mt-2.5 font-mono text-[12px] tabular-nums text-[var(--muted)]"}>
      {visits === null ? null : `${formatVisits.format(visits)} site ${visits === 1 ? "visit" : "visits"}`}
    </p>
  );
}
