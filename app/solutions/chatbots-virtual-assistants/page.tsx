import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { Conversation } from "@/components/signature/Conversation";
import { Flow } from "@/components/signature/Flow";
import { ToneDial } from "@/components/signature/ToneDial";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/chatbots-virtual-assistants", "AI chatbots and virtual assistants", "Assistants for web, phone and messaging that answer from your own information and hand over to a person gracefully.", "chatbots");

const manners = [
  { rule: "It says what it is.", why: "Nobody should have to guess whether they’re talking to a person." },
  { rule: "It admits what it doesn’t know.", why: "If the answer isn’t in your information, it says so and finds someone who can help." },
  { rule: "It lets go.", why: "Asking for a person always works, the first time, without a maze of options." },
  { rule: "It remembers only what it should.", why: "You choose how long conversations are kept and which details never are." },
];

export default function ChatbotsPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="AI chatbots and virtual assistants" title={["A good", "answer,", "right away"]} intro="Assistants that know your business, speak like your team and never leave a customer stuck in a loop." form="ripple" />
        <ImageBand name="chatbots" as="window" />
        <section aria-label="Example conversations" className="day py-24 lg:py-36">
          <div className="gutter">
            <Conversation />
          </div>
        </section>
        <section className="blue py-24 lg:py-32">
          <div className="gutter">
            <h2 className="text-xl font-semibold">Four manners we insist on</h2>
            <Reveal as="ul" className="mt-10 lg:mt-14">
              {manners.map((m, i) => (
                <li key={m.rule} className={`py-5 lg:flex lg:items-end lg:gap-10 lg:py-6 ${i % 2 ? "lg:flex-row-reverse lg:text-right" : ""}`}>
                  <span className="display block text-[clamp(2.3rem,4.6vw,5.8rem)] lg:max-w-[72%]">{m.rule}</span>
                  <span className="mt-3 block max-w-xs text-lg leading-snug lg:mt-0 lg:pb-3">{m.why}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
        <Flow
          title="What happens in the pause"
          nodes={[
            { x: 6, y: 50, label: "Question", note: "Typed, spoken or sent as a photo, in whatever words the customer likes." },
            { x: 29, y: 50, label: "Understand", note: "What’s being asked, how it’s being asked and whether anyone sounds upset." },
            { x: 53, y: 14, label: "Your pages", note: "Policies, guides and product details, read fresh each time." },
            { x: 53, y: 50, label: "Your systems", note: "Orders, bookings and accounts, with the same permissions your team has." },
            { x: 53, y: 86, label: "A person", note: "Chosen when the answer isn’t there, or when someone simply asks. The whole conversation goes with them." },
            { x: 83, y: 32, label: "Answer, with source", note: "A short reply, and the page it came from." },
          ]}
          links={[[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5]]}
        />
        <section className="bg-graphite py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-lg max-w-[14ch]">It should sound like you</SplitReveal>
            <div className="mt-14 lg:mt-20">
              <ToneDial />
            </div>
          </div>
        </section>
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">After launch, we read the conversations that went badly. That’s where the next improvement always is.</LitText>
        </section>
        <NextPage form="ripple" ground="day" title="Let’s talk about talking" body="Share the ten questions your team answers most. That’s enough to build a first version." next={{ href: "/solutions/custom-ai-software", label: "Custom software" }} />
      </main>
    </PageTransition>
  );
}
