
import { useState } from "react";
import "./styles.css";

const chapters = [
  { number: "01", title: "Scenes From Us", subtitle: "Little moments, forever memories.", tag: "THE MEMORIES" },
  { number: "02", title: "HER — The Film", subtitle: "A motion picture about my favourite person.", tag: "THE CINEMA" },
  { number: "03", title: "The Love Arcade", subtitle: "A little playfulness, a lot of love.", tag: "THE GAMES" },
  { number: "04", title: "Open When…", subtitle: "Words for every version of you.", tag: "THE LETTERS" },
  { number: "05", title: "Our Future", subtitle: "Everything I still dream of with you.", tag: "THE PROMISES" },
  { number: "06", title: "The Last Page", subtitle: "But never the end of our story.", tag: "THE FINALE" },
];

function App() {
  const [entered, setEntered] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main className="page-shell">
      <header style={{
        paddingTop: 28,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span className="eyebrow">A private edition</span>
        <span className="eyebrow">No. 01 / 2026</span>
      </header>

      <div className="thin-rule" style={{ marginTop: 18 }} />

      {!entered ? (
        <section style={{
          minHeight: "82vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: 50,
          paddingBottom: 40
        }}>
          <p className="eyebrow" style={{ textAlign: "center" }}>
            THE ANNIVERSARY EDITION
          </p>

          <h1 className="editorial-heading" style={{
            fontSize: "clamp(55px, 15vw, 82px)",
            textAlign: "center",
            margin: "34px 0 8px"
          }}>
            The Art
            <br />
            <span className="italic-heading">of Us.</span>
          </h1>

          <p style={{
            textAlign: "center",
            fontSize: 12,
            letterSpacing: 3,
            color: "var(--muted)",
            marginTop: 18
          }}>
            A STORY WRITTEN IN LOVE
          </p>

          <div style={{
            margin: "42px auto 30px",
            width: "100%",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            padding: "22px 8px",
            textAlign: "center"
          }}>
            <p className="eyebrow">THE COVER STORY</p>
            <h2 className="editorial-heading" style={{
              fontSize: 30,
              margin: "12px 0"
            }}>
              For Shruti,
            </h2>
            <p className="italic-heading" style={{
              fontSize: 19,
              color: "var(--muted)",
              margin: 0
            }}>
              My favourite work of art.
            </p>
          </div>

          <p style={{
            textAlign: "center",
            fontSize: 11,
            letterSpacing: 2,
            color: "var(--muted)"
          }}>
            TWENTIETH DECEMBER · 2026
          </p>

          <button
            className="editorial-button"
            onClick={() => setEntered(true)}
            style={{ marginTop: 38, width: "100%" }}
          >
            Open this edition →
          </button>
        </section>
      ) : (
        <section style={{ paddingTop: 48, paddingBottom: 40 }}>
          <p className="eyebrow">WELCOME TO YOUR EDITION</p>

          <h1 className="editorial-heading" style={{
            fontSize: 48,
            margin: "20px 0 12px"
          }}>
            Every page,
            <br />
            <span className="italic-heading">a piece of us.</span>
          </h1>

          <p style={{
            color: "var(--muted)",
            fontSize: 13,
            lineHeight: 1.8,
            marginBottom: 35
          }}>
            A collection of memories, little adventures and all the
            things my heart has been wanting to tell you.
          </p>

          <div className="thin-rule" />

          {chapters.map((chapter, index) => (
            <button
              key={chapter.number}
              onClick={() => setSelected(index)}
              style={{
                width: "100%",
                border: "none",
                borderBottom: "1px solid var(--line)",
                background: "transparent",
                padding: "23px 0",
                display: "grid",
                gridTemplateColumns: "42px 1fr 22px",
                textAlign: "left",
                color: "var(--ink)",
                alignItems: "center"
              }}
            >
              <span className="eyebrow">{chapter.number}</span>

              <span>
                <span className="eyebrow" style={{ display: "block", marginBottom: 7 }}>
                  {chapter.tag}
                </span>
                <span className="editorial-heading" style={{ fontSize: 22 }}>
                  {chapter.title}
                </span>
                <span style={{
                  display: "block",
                  fontSize: 11,
                  color: "var(--muted)",
                  marginTop: 6
                }}>
                  {chapter.subtitle}
                </span>
              </span>

              <span style={{ fontSize: 20 }}>↗</span>
            </button>
          ))}

          {selected !== null && (
            <div style={{
              marginTop: 28,
              padding: 22,
              border: "1px solid var(--line)",
              background: "rgba(216, 200, 184, 0.16)"
            }}>
              <p className="eyebrow">CHAPTER {chapters[selected].number}</p>
              <h2 className="editorial-heading" style={{ fontSize: 27 }}>
                {chapters[selected].title}
              </h2>
              <p style={{
                color: "var(--muted)",
                fontSize: 13,
                lineHeight: 1.7
              }}>
                {chapters[selected].subtitle}
              </p>
              <p className="italic-heading" style={{ fontSize: 17 }}>
                Something beautiful is waiting here.
              </p>
              <button
                className="editorial-button"
                onClick={() => setSelected(null)}
                style={{ width: "100%" }}
              >
                Back to the index
              </button>
            </div>
          )}
        </section>
      )}

      <footer style={{ paddingBottom: 25, textAlign: "center" }}>
        <div className="thin-rule" />
        <p className="eyebrow" style={{ marginTop: 18 }}>
          MADE WITH LOVE · ONLY FOR YOU
        </p>
      </footer>
    </main>
  );
}

export default App;
