
import { useState } from "react";
import "./styles.css";

function App() {
  const [entered, setEntered] = useState(false);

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
          {entered ? "Your story awaits ♥" : "Open this edition →"}
        </button>

        {entered && (
          <p style={{
            textAlign: "center",
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 19,
            marginTop: 25
          }}>
            Every page begins with you.
          </p>
        )}
      </section>

      <footer style={{
        paddingBottom: 25,
        textAlign: "center"
      }}>
        <div className="thin-rule" />
        <p className="eyebrow" style={{ marginTop: 18 }}>
          MADE WITH LOVE · ONLY FOR YOU
        </p>
      </footer>
    </main>
  );
}

export default App;
