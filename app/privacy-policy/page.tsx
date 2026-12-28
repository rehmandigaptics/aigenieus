import { LegalPage, type Clause } from "@/components/page/LegalPage";
import { PageTransition } from "@/components/page/PageTransition";
import { CONTACT_EMAIL } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/privacy-policy", "Privacy policy", "What information aigenieus collects through this website, why, and the choices you have.");

const clauses: Clause[] = [
  { id: "scope", title: "What this covers", short: "This website, and messages you send us.", body: ["This policy explains how aigenieus (“we”, “us”) handles personal information when you visit this website or contact us.", "Work we carry out for clients is covered by a separate agreement with each client, which sets out how their data is handled."] },
  { id: "collect", title: "What we collect", short: "What you choose to send us.", body: ["Our contact form is provided by 360GrowthLab. When you submit it, your answers are sent to us and stored through their form service, along with technical details such as the page you sent it from. You can also email us directly.", "A message may include your name, email address, company and whatever you decide to tell us. Please don’t include sensitive information, such as health or financial records.", "Like most websites, our hosting provider may keep short technical logs, such as an IP address and the page requested, to keep the site secure and running."] },
  { id: "use", title: "How we use it", short: "To reply, and to work with you if you’d like that.", body: ["We use your message to answer you, prepare a proposal if you ask for one and keep a record of what we’ve agreed.", "We rely on your request to hear from us, on steps you ask us to take before a contract, or on our legitimate interest in running and protecting our business."] },
  { id: "cookies", title: "Cookies", short: "None for advertising. The contact form may use its own.", body: ["This website doesn’t set cookies for advertising or analytics. The contact form comes from another service, which may use cookies or browser storage to keep the form secure and to remember details you’ve entered. If that changes, we’ll update this page and ask for your consent where the law requires it."] },
  { id: "share", title: "Who we share it with", short: "Suppliers who help us operate, and nobody else.", body: ["We use suppliers for services such as email, hosting and our contact form, which 360GrowthLab provides. They may process information on our behalf and only under our instructions.", "We don’t sell personal information. We may disclose it if the law requires us to."] },
  { id: "ai", title: "AI and your information", short: "Your messages don’t train public models.", body: ["We don’t use the messages you send us to train public AI models. If we use an AI tool to help with our own correspondence, we use business services that don’t train on our content."] },
  { id: "keep", title: "How long we keep it", short: "As long as it’s useful to you or required of us.", body: ["We keep messages for as long as we need them to deal with your request and to meet our legal duties. After that, we delete them."] },
  { id: "rights", title: "Your rights", short: "Ask to see it, correct it or have it deleted.", body: ["Depending on where you live, you may have the right to see, correct, delete, restrict or move the personal information we hold about you, and to object to how we use it.", `To use any of these rights, write to ${CONTACT_EMAIL}. You can also complain to your local data protection authority.`] },
  { id: "changes", title: "Changes", short: "We’ll date every update.", body: ["If we change this policy, we’ll publish the new version here and update the date at the top."] },
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <main id="main">
        <LegalPage title={["Privacy", "policy"]} form="frame" updated="29 December 2026" intro="We ask for very little and say plainly what we do with it. The blue line under each heading is the short version." clauses={clauses} />
      </main>
    </PageTransition>
  );
}
