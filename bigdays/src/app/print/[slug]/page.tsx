import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { cleanName, getProduct, letterWord, nameScript, products } from "@/lib/catalog";

const slugs = ["tiffin", ...products.map((product) => product.sample)];

export function generateStaticParams() {
  return Array.from(new Set(slugs)).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.sample === slug);
  const title = slug === "tiffin" ? "Weekly tiffin planner" : product?.title ?? "Sample page";
  return { title: `${title} — A4` };
}

export default async function PrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string; script?: string; favorite?: string; pack?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  if (slug !== "tiffin" && !products.some((product) => product.sample === slug)) notFound();

  const name = cleanName(query.name ?? "") || "Aanya";
  const script = query.script === "hi" || nameScript(name) === "hi" ? "hi" : "en";
  const favorite = cleanName(query.favorite ?? "") || "Mango";
  const back = getProduct(slug === "tiffin" ? "school-year-kit" : slug);

  return (
    <div className="a4-screen">
      <div className="a4-bar no-print">
        <Link href={slug === "name-pack" ? "/make" : back ? `/shop/${back.slug}` : "/"}>Back to Bigdays</Link>
        <PrintButton />
      </div>
      <article className="a4">
        <Sheet slug={slug} name={name} script={script} favorite={favorite} pack={query.pack} />
        <footer>Bigdays · A4 · print at home or at the xerox shop · personal use</footer>
      </article>
    </div>
  );
}

function Sheet({
  slug,
  name,
  script,
  favorite,
  pack,
}: {
  slug: string;
  name: string;
  script: "en" | "hi";
  favorite: string;
  pack?: string;
}) {
  if (slug === "tiffin") return <Tiffin />;
  if (slug === "name-pack") return <NameSheet name={name} script={script} favorite={favorite} pack={pack} />;
  if (slug === "monthly-hisaab" || slug === "festival-shopping") return <Hisaab kind={slug} />;
  if (slug === "school-year-kit" || slug === "exam-countdown") return <School kind={slug} />;
  if (slug === "shaadi-binder") return <Shaadi />;
  if (slug === "diwali-at-home" || slug === "holi-weekend") return <Festival kind={slug} />;
  if (slug === "night-train") return <StoryCover name={name} />;
  notFound();
}

function Tiffin() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <>
      <p className="kicker">Bigdays · free page</p>
      <h1>This week’s tiffin</h1>
      <p>Write it Sunday night. The school box is the middle column.</p>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Breakfast</th>
            <th>Tiffin</th>
            <th>Dinner</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <th>{day}</th>
              <td style={{ height: 36 }} />
              <td />
              <td />
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Fruit and notes</h2>
      <div className="line" />
      <div className="line" />
    </>
  );
}

function NameSheet({
  name,
  script,
  favorite,
  pack,
}: {
  name: string;
  script: "en" | "hi";
  favorite: string;
  pack?: string;
}) {
  const first = name.charAt(0);
  const word = letterWord[first.toLowerCase()];
  const title = pack === "story" ? `${name} and the night train` : pack === "festival" ? `${name}’s Diwali card` : "Trace your name";
  return (
    <>
      <p className="kicker">Bigdays · sample</p>
      <h1>{title}</h1>
      <p>{script === "hi" ? "Trace each akshar. Start where the line is thickest." : "Start at the top of each letter. Lift the pencil at the end of the dash."}</p>
      <svg viewBox="0 0 700 220" role="img" aria-label={`Name tracing for ${name}`}>
        <text
          x="350"
          y="150"
          textAnchor="middle"
          fontSize={name.length > 10 ? 72 : 110}
          fontFamily="inherit"
          fontWeight="600"
          fill="none"
          stroke="#5C564F"
          strokeWidth="3"
          strokeDasharray="10 7"
        >
          {name}
        </text>
      </svg>
      {script === "en" && word ? (
        <p style={{ fontSize: 22 }}>
          <strong>{first.toUpperCase()}</strong> is for {word}.
        </p>
      ) : null}
      <p style={{ fontSize: 18 }}>Favourite thing: {favorite}.</p>
      <h2>Write it once more</h2>
      <div className="line" />
      <div className="line" />
      <div className="line" />
    </>
  );
}

function Hisaab({ kind }: { kind: string }) {
  const rows = kind === "festival-shopping"
    ? ["Amount I chose before leaving", "People and gifts", "Clothes", "Sweets and fruit", "Travel", "Coming-home total"]
    : ["Money in", "Rent", "School fees", "EMIs", "Kirana", "Festival and gifts", "Left for the month"];
  return (
    <>
      <p className="kicker">Bigdays · sample</p>
      <h1>{kind === "festival-shopping" ? "Festival shopping" : "Monthly hisaab"}</h1>
      <p>{kind === "festival-shopping" ? "Write the amount before the market." : "Month: _______________"}</p>
      {rows.map((row) => (
        <div className="checkrow" key={row}>
          <span className="box" />
          <span style={{ flex: 1 }}>
            {row}
            <span className="line" style={{ display: "block", marginTop: 6 }} />
          </span>
        </div>
      ))}
    </>
  );
}

function School({ kind }: { kind: string }) {
  if (kind === "exam-countdown") {
    return (
      <>
        <p className="kicker">Bigdays · sample</p>
        <h1>Today’s revision</h1>
        <p>Three blocks. Then stop.</p>
        {["Block 1", "Block 2", "Block 3", "Stop time"].map((row) => (
          <div key={row} className="checkrow">
            <span className="box" />
            <span style={{ flex: 1 }}>
              {row}
              <span className="line" style={{ display: "block", marginTop: 6 }} />
            </span>
          </div>
        ))}
        <h2>Paper date</h2>
        <div className="line" />
      </>
    );
  }
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <>
      <p className="kicker">Bigdays · sample</p>
      <h1>This school week</h1>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Take to school</th>
            <th>Homework</th>
            <th>Tiffin</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <th>{day}</th>
              <td style={{ height: 42 }} />
              <td />
              <td />
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Shaadi() {
  const rows = [
    "Mehendi — day and start time",
    "Haldi",
    "Sangeet",
    "Wedding",
    "Reception or vidaai",
    "Who holds the guest list",
    "Advances already paid",
    "Outfit still with the tailor",
    "A quiet hour that is not for errands",
  ];
  return (
    <>
      <p className="kicker">Bigdays · sample</p>
      <h1>This wedding month</h1>
      <p>One line, one person. If nobody’s name is next to it, it is still a wish.</p>
      {rows.map((row) => (
        <div className="checkrow" key={row}>
          <span className="box" />
          <span>
            {row}
            <span style={{ color: "#5C564F" }}> — </span>
          </span>
        </div>
      ))}
    </>
  );
}

function Festival({ kind }: { kind: string }) {
  const rows = kind === "holi-weekend"
    ? ["Oil and clothes set aside on Friday", "Colours, counted", "Who is staying dry", "Neighbours to greet", "Monday school bag"]
    : ["Rooms to clean", "Diyas and lights", "Gift list and a number", "Mithai", "Who is coming", "The evening that stays quiet"];
  return (
    <>
      <p className="kicker">Bigdays · sample</p>
      <h1>{kind === "holi-weekend" ? "Holi weekend" : "Diwali at home"}</h1>
      {rows.map((row) => (
        <div className="checkrow" key={row}>
          <span className="box" />
          <span>{row}</span>
        </div>
      ))}
      <h2>Notes</h2>
      <div className="line" />
      <div className="line" />
      <div className="line" />
    </>
  );
}

function StoryCover({ name }: { name: string }) {
  return (
    <>
      <p className="kicker">Bigdays · sample cover</p>
      <h1>The Night Train to Nani’s</h1>
      <p style={{ fontSize: 28, marginTop: 28 }}>starring</p>
      <p style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.1, marginTop: 8 }}>{name}</p>
      <p style={{ marginTop: 28 }}>
        A mango, a blue sweater, and a berth by the window. Read the first pages on the story shelf. This cover is the printable sample.
      </p>
    </>
  );
}
