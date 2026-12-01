import type { FaqItem } from "@/content/faq";

/**
 * Acordeón del rediseño: pregunta en semibold y círculo con +/−
 * (gris cerrado, navy abierto). <details> nativo: funciona sin JS.
 */
export function Faq({ items, defaultOpenFirst = false }: { items: readonly FaqItem[]; defaultOpenFirst?: boolean }) {
  return (
    <div className="divide-y divide-cream-300 border-y border-cream-300">
      {items.map((item, i) => (
        <details key={item.question} className="group" open={defaultOpenFirst && i === 0 ? true : undefined}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 sm:py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[18px] font-semibold leading-[1.3] text-navy-900 sm:text-[21px]">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="relative inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream-100 text-navy-900 transition-colors duration-200 group-open:bg-navy-900 group-open:text-white"
            >
              <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
              <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-200 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="pb-6 pr-0 text-[16px] leading-[1.7] text-ink-900 sm:pr-14 sm:text-[17px]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
