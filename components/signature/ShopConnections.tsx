import { LitText } from "@/components/page/LitText";
import { Reveal } from "@/components/page/Reveal";

const systems = [
  { name: "Your shop", fact: "Jacket, medium. Bought Monday.", icon: "M4 9.5 5.5 4h13L20 9.5M4 9.5v10.5h16V9.5M4 9.5h16M9.5 20v-6h5v6" },
  { name: "Your warehouse", fact: "Large, same colour. In stock.", icon: "M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" },
  { name: "Your helpdesk", fact: "Size swaps are free for 30 days.", icon: "M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v5H4zM17 13h3v5h-3zM18.5 18c0 2-2 3-5 3" },
];

const FLOW = "motion-safe:animate-[flow_1.1s_linear_infinite]";

function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-20 place-items-center rounded-full bg-[#0b1430] ring-1 ring-volt/50 xl:size-24 ${className}`}>
      <svg viewBox="0 0 40 40" className="size-10 xl:size-12">
        <path d="M31.3 11.5A14 14 0 1 0 34 20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="20" cy="20" r="5" className="fill-volt" />
      </svg>
    </span>
  );
}

/** Three systems feed one reply. The customer only ever sees the reply. */
export function ShopConnections() {
  return (
    <section className="gutter py-24 lg:py-36">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-0">
        <LitText as="h2" className="max-w-[20ch] text-[clamp(2.1rem,3.7vw,4.5rem)]">We connect to the shop, warehouse and helpdesk you already use</LitText>
        <p className="max-w-md text-balance text-lg text-silver lg:self-end lg:text-xl">Your customers won’t notice a thing, except that it works.</p>
      </div>

      <Reveal className="mt-14 grid lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,5fr)]">
        <ul className="grid gap-3 lg:auto-rows-fr lg:gap-4">
          {systems.map((s) => (
            <li key={s.name} className="flex items-center gap-4 rounded-2xl bg-graphite p-5 xl:gap-6 xl:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gunmetal xl:size-14">
                <svg viewBox="0 0 24 24" className="size-6 xl:size-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
              </span>
              <div>
                <h3 className="text-lg font-semibold xl:text-xl">{s.name}</h3>
                <p className="mt-0.5 leading-snug text-silver xl:text-lg">{s.fact}</p>
              </div>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="relative grid h-44 place-items-center lg:h-auto">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full text-volt lg:block" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 9">
            {["M0 16.7C30 16.7 24 50 50 50", "M0 50H50", "M0 83.3C30 83.3 24 50 50 50", "M50 50H100"].map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" className={FLOW} />
            ))}
          </svg>
          <svg className="absolute inset-y-0 left-1/2 h-full w-1 -translate-x-1/2 text-volt lg:hidden" viewBox="0 0 4 176" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 9">
            <path d="M2 2V174" className={FLOW} />
          </svg>
          <Mark className="relative" />
        </div>

        <div className="day flex flex-col rounded-2xl p-6 sm:p-8 xl:p-10">
          <h3 className="text-lg font-semibold xl:text-xl">What your customer sees</h3>
          <div className="my-auto grid gap-3 py-8">
            <p className="max-w-[85%] justify-self-end rounded-2xl rounded-br-md bg-volt px-5 py-3.5 text-lg leading-snug text-white">Can I swap my medium for a large?</p>
            <p className="max-w-[90%] justify-self-start rounded-2xl rounded-bl-md bg-white px-5 py-3.5 text-lg leading-snug">Yes, and it’s free. Your large is set aside, and the return label is in your inbox.</p>
          </div>
          <p className="text-base text-steel">An example conversation</p>
        </div>
      </Reveal>
    </section>
  );
}
