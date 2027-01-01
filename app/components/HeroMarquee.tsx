/**
 * The homepage hero visual. UIUX PAGE 1 "Hero visual direction" rules out
 * stock photography and asks for a technical composition; this is a slow
 * vertical drift of interface fragments from the five portfolio products.
 *
 * It is decoration, so the whole thing is aria-hidden. A screen reader
 * reading out twelve abstract card skeletons would be noise, and every
 * product named here appears again in the work section as real content.
 *
 * Each column's cards are rendered twice, which is what lets the CSS
 * animation translate by -50% and loop without a visible seam.
 */

type Card =
  | { tag: string; kind: "chip"; chip: string; bars: ("w40" | "w60" | "w80")[] }
  | { kind: "graph"; tag: string; heights: number[]; trailingBar?: boolean };

const columnOne: Card[] = [
  { tag: "SKEDULEY", kind: "chip", chip: "Booking confirmed", bars: ["w80", "w60"] },
  { tag: "OPSLY HR", kind: "graph", heights: [40, 70, 55, 85, 35, 65], trailingBar: true },
  { tag: "EDUPLAN360", kind: "chip", chip: "95% visa success", bars: ["w60", "w80"] },
];

const columnTwo: Card[] = [
  { tag: "KEMUKO", kind: "chip", chip: "Early access +240", bars: ["w60", "w40"] },
  { tag: "KONGILA", kind: "chip", chip: "In development", bars: ["w80", "w60"] },
  { tag: "EDUPLAN360", kind: "graph", heights: [50, 80, 65, 90, 45] },
];

function UiCard({ card }: { card: Card }) {
  return (
    <div className="ui-card">
      <div className="top">
        <span /><span /><span />
        <span className="tag">{card.tag}</span>
      </div>
      {card.kind === "graph" ? (
        <>
          <div className="graph">
            {card.heights.map((h, i) => (
              <i key={i} style={{ height: `${h}%`, background: "var(--signal)" }} />
            ))}
          </div>
          {card.trailingBar && <div className="bar w40" style={{ marginTop: "10px" }} />}
        </>
      ) : (
        <>
          {card.bars.map((w, i) => <div key={i} className={`bar ${w}`} />)}
          <div className="chip">{card.chip}</div>
        </>
      )}
    </div>
  );
}

const Column = ({ cards, reverse }: { cards: Card[]; reverse?: boolean }) => (
  <div className={`marquee-col${reverse ? " rev" : ""}`}>
    {[...cards, ...cards].map((c, i) => <UiCard key={i} card={c} />)}
  </div>
);

export default function HeroMarquee() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <Column cards={columnOne} />
      <Column cards={columnTwo} reverse />
    </div>
  );
}
