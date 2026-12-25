import { LegalPage, type Clause } from "@/components/page/LegalPage";
import { PageTransition } from "@/components/page/PageTransition";
import { CONTACT_EMAIL } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/terms-and-conditions", "Terms and conditions", "The terms for using the aigenieus website.");

const clauses: Clause[] = [
  { id: "agreement", title: "About these terms", short: "Using this site means you accept them.", body: ["These terms apply to your use of this website, which is run by aigenieus (“we”, “us”). If you don’t agree with them, please don’t use the site.", "Any project we carry out for you has its own written agreement. Where the two differ, that agreement comes first."] },
  { id: "information", title: "Information on this site", short: "It’s general, and it isn’t professional advice.", body: ["We take care to keep the site accurate, but we can’t promise that everything is complete or up to date. Nothing here is legal, medical, financial or other professional advice.", "A page on this site isn’t an offer to provide a service on particular terms."] },
  { id: "demos", title: "Demonstrations", short: "The examples are illustrations with invented data.", body: ["Interactive demonstrations on this site use sample names, figures and conversations. They show how a system might behave and aren’t records of client work or a promise of results."] },
  { id: "use", title: "Acceptable use", short: "Please don’t break it or misuse it.", body: ["You agree not to disrupt the site, attempt to gain access to systems you aren’t entitled to, introduce harmful code or use the site for anything unlawful."] },
  { id: "ownership", title: "Ownership", short: "The design and content belong to us or our licensors.", body: ["You’re welcome to read, share links to and quote short passages from this site with credit. Please ask before copying larger parts or using our name, design or images commercially.", "Names of other companies’ products belong to their owners. Mentioning them doesn’t mean they endorse us."] },
  { id: "links", title: "Links to other sites", short: "We don’t control where they lead.", body: ["We link to other websites for convenience. We aren’t responsible for their content or how they handle your information."] },
  { id: "liability", title: "Our responsibility to you", short: "Limited, where the law allows it.", body: ["We provide this website as it is. As far as the law allows, we aren’t liable for loss that results from using it or from being unable to use it.", "Nothing in these terms limits liability that can’t be limited by law, or affects rights you have as a consumer."] },
  { id: "law", title: "Governing law", short: "The law of the place where we’re established.", body: ["These terms are governed by the law of the country in which aigenieus is established, without taking away any protection you have under the law where you live."] },
  { id: "contact", title: "Changes and contact", short: "Questions are welcome.", body: ["We may update these terms and will change the date at the top when we do.", `If anything here is unclear, write to ${CONTACT_EMAIL}.`] },
];

export default function TermsPage() {
  return (
    <PageTransition>
      <main id="main">
        <LegalPage title={["Terms and", "conditions"]} form="book" updated="25 December 2026" intro="These are the terms and conditions for using this website. The blue line under each heading is the short version." clauses={clauses} />
      </main>
    </PageTransition>
  );
}
