"use client";

import { useState } from "react";

const rooms = [
  { name: "Front door", job: "Enquiries", body: "A message arrives at eleven at night. It’s answered in minutes with facts from the listing, and the buyer’s must-haves are noted.", box: [20, 300, 200, 180], label: [120, 395] },
  { name: "Living room", job: "Viewings", body: "Times are offered from the agent’s real calendar, grouped by neighbourhood so nobody crosses town twice.", box: [20, 20, 330, 280], label: [185, 165] },
  { name: "Kitchen", job: "Listings", body: "A first draft of the description, written from the survey and photographs. The agent adds what only a visit reveals.", box: [350, 20, 230, 200], label: [465, 125] },
  { name: "Study", job: "Documents", body: "Tenancies, certificates and offers are read on arrival. Missing signatures and expiring dates are raised early.", box: [350, 220, 230, 260], label: [465, 355] },
  { name: "Garden", job: "Maintenance", body: "A tenant sends a photo of a leak. It’s described, prioritised and sent to an approved contractor, within your spending limit.", box: [580, 20, 200, 460], label: [680, 255] },
];

/** Each room of a flat holds one part of the agency's day. */
export function FloorPlan() {
  const [active, setActive] = useState(0);
  const room = rooms[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[4vw]">
      <div className="relative" style={{ aspectRatio: "800 / 500" }}>
        <svg viewBox="0 0 800 500" className="absolute inset-0 size-full" aria-hidden="true">
          {rooms.map((r, i) => (
            <rect key={r.name} x={r.box[0]} y={r.box[1]} width={r.box[2]} height={r.box[3]} className={`transition-[fill] duration-500 ${i === active ? "fill-volt" : "fill-graphite"}`} />
          ))}
          <g className="stroke-silver" strokeWidth="7" fill="none" strokeLinecap="square">
            <path d="M20 420v60h560V20H20v330M350 20v60M350 140v170M350 380v100M350 220h70M490 220h90M20 300h90M170 300h180M220 300v50M220 420v60" />
          </g>
          <path d="M580 20h200v460H580" fill="none" className="stroke-steel" strokeWidth="2.5" strokeDasharray="3 10" />
          <g className="stroke-steel" strokeWidth="1.8" fill="none">
            <path d="M20 420a70 70 0 0 0 70-70H20" />
            <path d="M350 140a60 60 0 0 0-60-60h60" />
            <path d="M110 300a60 60 0 0 0 60 60v-60" />
            <path d="M420 220a70 70 0 0 1 70 70v-70" />
          </g>
        </svg>
        {rooms.map((r, i) => (
          <button
            key={r.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="absolute grid place-items-center"
            style={{ left: `${r.box[0] / 8}%`, top: `${r.box[1] / 5}%`, width: `${r.box[2] / 8}%`, height: `${r.box[3] / 5}%` }}
          >
            <span className={`text-[clamp(0.72rem,1.55vw,1.6rem)] font-semibold tracking-tight transition-colors duration-500 ${i === active ? "text-white" : "text-steel"}`}>{r.job}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-lg text-steel">{room.name}</p>
        <h3 className="display type-lg mt-2">{room.job}</h3>
        <p className="mt-5 min-h-40 text-lg text-silver">{room.body}</p>
      </div>
    </div>
  );
}
