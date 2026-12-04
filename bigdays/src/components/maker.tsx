"use client";

import { useState } from "react";
import Link from "next/link";
import { Fold } from "@/components/ui";
import { cleanName, letterWord, nameScript, rupee } from "@/lib/catalog";

type PackId = "name" | "festival" | "story";

const packs: { id: PackId; title: string; price: string; blurb: string }[] = [
  { id: "name", title: "My Name Pack", price: "₹175", blurb: "Tracing, the first letter, and a certificate." },
  { id: "festival", title: "Their festival page", price: "₹175", blurb: "A Diwali card line with their name on it." },
  { id: "story", title: "Night train story", price: "₹199", blurb: "They ride the train to Nani’s." },
];

const favorites = ["Mango", "Train", "Kite", "Star"] as const;

export function Maker({
  onSale,
  initialName = "Aanya",
  initialPack = "name",
}: {
  onSale: boolean;
  initialName?: string;
  initialPack?: PackId;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(initialPack === "name" ? 1 : 2);
  const [pack, setPack] = useState<PackId>(initialPack);
  const [name, setName] = useState(initialName);
  const [scriptChoice, setScriptChoice] = useState<"en" | "hi">("en");
  const [favorite, setFavorite] = useState<(typeof favorites)[number]>("Mango");

  const safe = cleanName(name) || "Aanya";
  const script = scriptChoice === "hi" || nameScript(safe) === "hi" ? "hi" : "en";
  const first = safe.replace(/[^A-Za-z\u0900-\u097F].*$/u, "").charAt(0);
  const word = letterWord[first.toLowerCase()] ?? favorite.toLowerCase();
  const fontSize = safe.length > 12 ? 42 : safe.length > 8 ? 56 : 78;

  const printHref = `/print/name-pack?${new URLSearchParams({
    name: safe,
    script,
    favorite,
    pack,
  }).toString()}`;

  const chosen = packs.find((item) => item.id === pack) ?? packs[0];

  return (
    <div>
      <ol className="progress" aria-label="Steps">
        {[
          [1, "Pick a pack"],
          [2, "Their name"],
          [3, "See the page"],
        ].map(([n, label]) => (
          <li key={n} aria-current={step === n ? "step" : undefined}>
            <span>{n}</span>
            {label}
          </li>
        ))}
      </ol>

      {step === 1 ? (
        <fieldset className="fieldset" style={{ marginTop: 22 }}>
          <legend>1. Pick a pack</legend>
          <div className="packs">
            {packs.map((item) => (
              <label key={item.id} className="pack">
                <input
                  type="radio"
                  name="pack"
                  checked={pack === item.id}
                  onChange={() => setPack(item.id)}
                />
                <strong>{item.title}</strong>
                <em>{onSale ? item.price : item.id === "story" ? "₹299" : "₹249"}</em>
                <small>{item.blurb}</small>
              </label>
            ))}
          </div>
          <div className="maker-actions">
            <button className="btn btn-primary" type="button" onClick={() => setStep(2)}>
              Next: their name
            </button>
          </div>
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset className="fieldset" style={{ marginTop: 22 }}>
          <legend>2. Tell us about them</legend>
          <div className="field">
            <label htmlFor="child-name">First name</label>
            <input
              id="child-name"
              type="text"
              value={name}
              maxLength={18}
              autoComplete="given-name"
              placeholder={scriptChoice === "hi" ? "आरव" : "Aanya"}
              onChange={(event) => setName(event.target.value)}
            />
            <p className="hint">First name only. It lives in the link you open. We do not save it.</p>
          </div>
          <div className="field">
            <span className="field-label">Script</span>
            <div className="seg" role="radiogroup" aria-label="Script">
              <label>
                <input
                  type="radio"
                  name="script"
                  checked={scriptChoice === "en"}
                  onChange={() => setScriptChoice("en")}
                />
                English
              </label>
              <label>
                <input
                  type="radio"
                  name="script"
                  checked={scriptChoice === "hi"}
                  onChange={() => setScriptChoice("hi")}
                />
                Hindi
              </label>
            </div>
            {scriptChoice === "hi" ? (
              <p className="hint">Type the name in Devanagari if you want the tracing in Hindi. Example: आरव.</p>
            ) : null}
          </div>
          <div className="field">
            <span>A favourite thing</span>
            <div className="seg" role="radiogroup" aria-label="Favourite thing">
              {favorites.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="favorite"
                    checked={favorite === item}
                    onChange={() => setFavorite(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
          <div className="maker-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(1)}>
              Back
            </button>
            <button className="btn btn-primary" type="button" onClick={() => setStep(3)} disabled={!cleanName(name)}>
              See their page
            </button>
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <div className="preview-grid" style={{ marginTop: 22 }}>
          <div className="sheet trace-sheet">
            <Fold />
            <p className="hint">{chosen.title}</p>
            <h2 style={{ fontSize: 28, marginTop: 8 }}>
              {pack === "story" ? `starring ${safe}` : pack === "festival" ? `${safe}’s Diwali card` : "Trace your name"}
            </h2>
            <svg viewBox="0 0 640 180" role="img" aria-label={`Tracing preview for ${safe}`}>
              <text
                className="dashed-name"
                x="320"
                y="120"
                textAnchor="middle"
                fontSize={fontSize}
                fontFamily="inherit"
              >
                {safe}
              </text>
            </svg>
            {script === "en" ? (
              <p>
                <strong style={{ color: "var(--coral-deep)", fontSize: 28 }}>{first.toUpperCase()}</strong> is for {word}. Favourite thing: {favorite.toLowerCase()}.
              </p>
            ) : (
              <p>Trace each akshar slowly. Favourite thing: {favorite.toLowerCase()}.</p>
            )}
          </div>
          <div>
            <h2 style={{ fontSize: 32 }}>Ready to print</h2>
            <p className="lede">
              This sample is a real A4 page with {safe} on it. The full pack, {chosen.title}, is {onSale ? chosen.price : rupee(pack === "story" ? 299 : 249)} once UPI checkout is on.
            </p>
            <div className="maker-actions">
              <Link className="btn btn-joy" href={printHref}>
                Print this sample
              </Link>
              <button className="btn btn-ghost" type="button" onClick={() => setStep(2)}>
                Edit the name
              </button>
            </div>
            <p className="hint" style={{ marginTop: 12 }}>
              Nothing is stored. The name travels only in the link you open.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
