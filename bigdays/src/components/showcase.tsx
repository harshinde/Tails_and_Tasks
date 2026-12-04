"use client";

import { useState } from "react";
import Link from "next/link";

const tabs = [
  {
    id: "name",
    title: "Their name",
    sub: "Trace it, in the script you pick",
    caption: "A tracing page with their name, and the first letter written out.",
    href: "/make",
    cta: "Make a pack with their name",
    page: (
      <>
        <h3>Trace your name</h3>
        <div className="trace-line">Aanya</div>
        <p>A is for auto. Start at the dot, then the curve.</p>
        <div className="ruled" />
        <div className="ruled" />
        <div className="ruled" />
      </>
    ),
  },
  {
    id: "school",
    title: "School week",
    sub: "Timetable and the tiffin note",
    caption: "Monday to Friday, with a box for what goes in the tiffin.",
    href: "/shop/school-year-kit",
    cta: "See the school kit",
    page: (
      <>
        <h3>This week</h3>
        <ul>
          <li>Mon — maths, tiffin: roti roll</li>
          <li>Tue — English reading</li>
          <li>Wed — project due</li>
          <li>Thu — games kit</li>
          <li>Fri — test, early bag</li>
        </ul>
      </>
    ),
  },
  {
    id: "hisaab",
    title: "Monthly hisaab",
    sub: "The house, one page",
    caption: "Income, kirana, fees, and a festival line of its own.",
    href: "/shop/monthly-hisaab",
    cta: "See the hisaab",
    page: (
      <>
        <h3>December</h3>
        <ul>
          <li>In</li>
          <li>Rent and fees</li>
          <li>Kirana</li>
          <li>Wedding gifts</li>
          <li>Left</li>
        </ul>
      </>
    ),
  },
  {
    id: "shaadi",
    title: "Shaadi week",
    sub: "Mehendi to vidaai",
    caption: "One line per event, and who is holding the list.",
    href: "/shop/shaadi-binder",
    cta: "See the binder",
    page: (
      <>
        <h3>The week</h3>
        <ul>
          <li>Mehendi — Thursday</li>
          <li>Haldi — Friday morning</li>
          <li>Sangeet — Friday</li>
          <li>Wedding — Sunday</li>
          <li>Vidaai — Sunday night</li>
        </ul>
      </>
    ),
  },
];

export function Showcase() {
  const [current, setCurrent] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === current) ?? tabs[0];

  return (
    <div className="showcase">
      <div className="tabs" role="tablist" aria-label="Sample pages">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className="tab"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={tab.id === current}
            aria-controls="sample-panel"
            onClick={() => setCurrent(tab.id)}
          >
            <strong>{tab.title}</strong>
            <span>{tab.sub}</span>
          </button>
        ))}
      </div>
      <div className="stage-wrap">
        <div className="stage" id="sample-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
          <div className="fan fan-a" />
          <div className="fan fan-b" />
          <div className="page-mock">{active.page}</div>
        </div>
        <p className="stage-caption">{active.caption}</p>
        <Link className="btn btn-primary" href={active.href} style={{ marginTop: 14 }}>
          {active.cta}
        </Link>
      </div>
    </div>
  );
}
