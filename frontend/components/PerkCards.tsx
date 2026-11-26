import { perks } from "@/lib/data";

export default function PerkCards() {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {perks.map((perk) => (
        <li key={perk.title} className="rounded-xl border border-border bg-card p-4">
          <h3 className="font-bold">{perk.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{perk.text}</p>
        </li>
      ))}
    </ul>
  );
}
