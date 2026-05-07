import { Flame, Home, RotateCcw, Waves } from "lucide-react";

const icons = [RotateCcw, Waves, Flame, Home];

interface EmergencyBandProps {
  items: readonly string[];
}

export function EmergencyBand({ items }: EmergencyBandProps) {
  return (
    <section aria-label="Emergency service categories" className="bg-[#111] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 border-x border-white/10 md:grid-cols-4">
        {items.map((item, index) => {
          const Icon = icons[index] ?? RotateCcw;

          return (
            <div
              key={item}
              className="flex min-h-32 flex-col items-center justify-center gap-3 border-b border-r border-white/10 p-5 text-center md:border-b-0"
            >
              <Icon aria-hidden="true" className="size-8 text-[#d9aa3f]" />
              <p className="max-w-36 text-sm font-black uppercase leading-5 tracking-[0.08em]">
                {item}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
