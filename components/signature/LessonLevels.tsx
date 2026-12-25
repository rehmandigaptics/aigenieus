"use client";

import { useId, useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";

const levels = [
  { name: "Starting out", text: "Plants make their own food. They use sunlight, water and air to do it.", ask: "What three things does a plant need to make food?" },
  { name: "On track", text: "Leaves catch sunlight and use its energy to turn water and carbon dioxide into sugar. The plant keeps the sugar and lets oxygen go.", ask: "Where does the oxygen we breathe come from, and why does the plant release it?" },
  { name: "Ready for more", text: "Chlorophyll absorbs red and blue light more strongly than green. That energy splits water, releases oxygen and powers the reactions that fix carbon into glucose.", ask: "If you grew a plant under green light only, what would you expect to see? Design a test." },
  { name: "New to English", text: "Photosynthesis (foto-SIN-thuh-sis): how a plant makes food. The leaf takes in light. The root takes in water. The leaf makes sugar.", ask: "Point to the leaf. Point to the root. Which one takes in light?" },
];

/** One lesson, adapted for four learners. */
export function LessonLevels() {
  const id = useId();
  const [active, setActive] = useState(0);
  const level = levels[active];
  return (
    <div className="grid overflow-hidden rounded-xl lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div className="bg-gunmetal p-6 lg:p-10">
        <p className="text-silver">Lesson 6: photosynthesis</p>
        <TabList
          id={id}
          label="Choose a learner"
          items={levels.map((l) => l.name)}
          active={active}
          onSelect={setActive}
          className="mt-6 flex flex-wrap gap-x-6 gap-y-1 lg:mt-24 lg:flex-col lg:items-start"
          itemClassName={(on) => `display type-md py-2 text-left transition-colors duration-300 ${on ? "text-frost" : "text-steel hover:text-silver"}`}
        />
      </div>
      <TabPanel id={id} active={active} className="flex min-h-[27rem] flex-col justify-between bg-frost p-6 text-void lg:min-h-[36rem] lg:p-12">
        <p key={`t${active}`} className="fade-in text-[clamp(1.45rem,2.9vw,3.1rem)] font-medium leading-[1.18] tracking-[-0.03em]">
          {level.text}
        </p>
        <div key={`a${active}`} className="fade-in mt-10 border-t border-void/20 pt-6">
          <p className="font-semibold text-[#1d4fd0]">Question to close</p>
          <p className="mt-1 max-w-xl text-lg lg:text-xl">{level.ask}</p>
        </div>
      </TabPanel>
    </div>
  );
}
