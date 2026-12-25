import { PageTransition } from "@/components/page/PageTransition";
import { About } from "@/components/sections/About";
import { Agents } from "@/components/sections/Agents";
import { Automation } from "@/components/sections/Automation";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Faqs } from "@/components/sections/Faqs";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Product } from "@/components/sections/Product";
import { Solutions } from "@/components/sections/Solutions";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <PageTransition>
      <main id="main">
        <Hero />
        <Ecosystem />
        <About />
        <Solutions />
        <Agents />
        <Automation />
        <Product />
        <Industries />
        <WhyUs />
        <Process />
        <Faqs />
        <FinalCta />
      </main>
    </PageTransition>
  );
}
