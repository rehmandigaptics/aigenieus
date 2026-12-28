import { Boundary } from "@/components/page/Boundary";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { Cases } from "@/components/signature/Cases";
import { ClinicDay } from "@/components/signature/ClinicDay";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/healthcare", "Healthcare AI solutions", "AI that takes on the paperwork around care: notes, referrals, scheduling and messages, with clinicians making every clinical decision.", "healthcare");

const care = [
  { title: "Privacy", body: "We agree with your data protection lead where patient information goes, who can open it and how long it’s kept. Then we build to that agreement." },
  { title: "Consent", body: "Patients are told when AI is listening or writing. Saying no is easy, and changes nothing about their care." },
  { title: "Evidence", body: "Drafts link to the words they came from, so a clinician can check a sentence in seconds." },
];

export default function HealthcarePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="Healthcare AI solutions" title={["More time", "at the", "bedside"]} intro="Clinicians didn’t train for years to fill in forms. We take on the paperwork around care, and leave the care alone." form="helix" />
        <ImageBand name="healthcare" as="window" />
        <div className="day">
          <Struck
            title="What a clinic loses to paper"
            items={[
              { problem: "Notes finished at nine", answer: "Drafted before you leave", body: "With consent, the conversation becomes a draft note. The clinician corrects it and signs." },
              { problem: "A referral with a gap in it", answer: "Asked for on day one", body: "Missing results are spotted on arrival and the sender is asked before it can cause a delay." },
              { problem: "A slot nobody filled", answer: "Offered in minutes", body: "People who asked for short notice hear first, and the diary updates itself." },
            ]}
          />
        </div>
        <ClinicDay />
        <Cases
          look="over"
          title="Help on every side of the desk"
          photo="healthcare2"
          items={[
            { title: "At the front desk", body: "Messages sorted by what they need, with anything that sounds urgent raised to a nurse at once." },
            { title: "In the consulting room", body: "A draft taken from the conversation, so the clinician can look at the patient." },
            { title: "Back at home", body: "Follow-up instructions in plain words, in the patient’s own language, checked by the clinic." },
          ]}
        />
        <div className="day">
          <Boundary
            heading="There’s a line we don’t cross"
            does={{ title: "The system can", items: ["Sort messages and suggest an order", "Draft notes, letters and summaries", "Find gaps in a referral", "Offer, move and confirm appointments"] }}
            stays={{ title: "Only clinicians", items: ["Diagnose", "Decide on treatment", "Prescribe", "Sign anything into the record"] }}
          />
        </div>
        <section className="blue py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-giant lg:!text-[5.6vw]">Safe before it’s clever</SplitReveal>
            <Reveal as="dl" className="mt-16 grid gap-y-10 lg:mt-28 lg:grid-cols-12 lg:gap-x-[3vw]">
              {care.map((c, i) => (
                <div key={c.title} className={`border-t border-current/20 pt-6 ${["lg:col-span-5", "lg:col-span-4 lg:mt-24", "lg:col-span-3 lg:mt-48"][i]}`}>
                  <dt className="display type-lg">{c.title}</dt>
                  <dd className="mt-4 text-lg lg:text-xl">{c.body}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
        <NextPage form="helix" ground="day" title="Give the evening back" body="Begin with one clinic and one kind of letter. If the staff don’t want to keep it, we haven’t finished." next={{ href: "/industries/real-estate", label: "Real estate" }} />
      </main>
    </PageTransition>
  );
}
