import { useRef, useState } from "react";

const scenes = [
  {
    title: "The Girl in Every Frame",
    caption: "Some people make ordinary moments beautiful.",
    src: "/videos/scene-01.mp4",
  },
  {
    title: "Her Little World",
    caption: "Every smile deserves to be remembered.",
    src: "/videos/scene-02.mp4",
  },
  {
    title: "My Favourite Person",
    caption: "If I could save a feeling, it would be this one.",
    src: "/videos/scene-03.mp4",
  },
  {
    title: "And Always, Her",
    caption: "My favourite story has always been you.",
    src: "/videos/scene-04.mp4",
  },
];

export default function HERFilm() {
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const scene = scenes[current];

  function changeScene(index: number) {
    setCurrent(index);
    setUnavailable(false);
    setStarted(false);
  }

  return (
    <section style={{ padding: "35px 0" }}>
      <button
        onClick={() => window.history.back()}
        style={{
          border: 0,
          background: "transparent",
          color: "var(--muted)",
          padding: "8px 0",
          fontSize: 11,
          letterSpacing: 2,
        }}
      >
        ← BACK
      </button>

      <p className="eyebrow" style={{ marginTop: 35 }}>
        AN ORIGINAL MOTION PICTURE
      </p>

      <h1 className="editorial-heading" style={{
        fontSize: 55,
        margin: "18px 0"
      }}>
        HER.
        <br />
        <span className="italic-heading">The Film</span>
      </h1>

      <p style={{
        color: "var(--muted)",
        fontSize: 13,
        lineHeight: 1.8
      }}>
        A little collection of moments, smiles and memories.
        A film about the person who makes my world beautiful.
      </p>

      <div style={{
        marginTop: 30,
        background: "#24211F",
        color: "#F5F0E8",
        padding: "35px 18px",
        textAlign: "center"
      }}>
        <p style={{
          fontSize: 10,
          letterSpacing: 3,
          color: "#D8C8B8"
        }}>
          A FILM DEDICATED TO
        </p>

        <h2 style={{
          fontFamily: "var(--serif)",
          fontSize: 38,
          fontWeight: 400,
          margin: "15px 0"
        }}>
          Shruti.
        </h2>

        <p style={{
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontSize: 15,
          color: "#D8C8B8"
        }}>
          Every frame, a reason to smile.
        </p>
      </div>

      <div style={{ marginTop: 30 }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span className="eyebrow">SCENE {current + 1} / {scenes.length}</span>
          <span className="eyebrow">THE FILM</span>
        </div>

        <div style={{
          width: "100%",
          aspectRatio: "16 / 9",
          background: "#24211F",
          marginTop: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden"
        }}>
          {!unavailable ? (
            <video
              ref={videoRef}
              key={scene.src}
              src={scene.src}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setStarted(true)}
              onError={() => setUnavailable(true)}
              onEnded={() => {
                if (current < scenes.length - 1) {
                  changeScene(current + 1);
                }
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain"
              }}
            />
          ) : (
            <div style={{
              color: "#F5F0E8",
              textAlign: "center",
              padding: 20
            }}>
              <p style={{ fontSize: 30 }}>▶</p>
              <p className="eyebrow" style={{ color: "#D8C8B8" }}>
                YOUR MEMORY GOES HERE
              </p>
              <p style={{ fontSize: 12, lineHeight: 1.7 }}>
                We'll add your actual video for this scene.
              </p>
            </div>
          )}
        </div>

        <p className="eyebrow" style={{ marginTop: 25 }}>
          {scene.title}
        </p>

        <h2 className="editorial-heading" style={{
          fontSize: 27,
          margin: "10px 0"
        }}>
          {scene.caption}
        </h2>

        <div style={{
          display: "flex",
          gap: 10,
          marginTop: 25
        }}>
          <button
            className="editorial-button"
            disabled={current === 0}
            onClick={() => changeScene(current - 1)}
            style={{
              flex: 1,
              opacity: current === 0 ? 0.4 : 1
            }}
          >
            Previous
          </button>

          <button
            className="editorial-button"
            onClick={() => changeScene(
              current === scenes.length - 1 ? 0 : current + 1
            )}
            style={{ flex: 1 }}
          >
            {current === scenes.length - 1 ? "Replay" : "Next scene"}
          </button>
        </div>
      </div>

      <div style={{
        marginTop: 35,
        borderTop: "1px solid var(--line)",
        paddingTop: 25,
        textAlign: "center"
      }}>
        <p className="italic-heading" style={{ fontSize: 22 }}>
          "Of all the stories in the world,
          <br />you will always be my favourite."
        </p>
        <p className="eyebrow" style={{ marginTop: 20 }}>
          END OF PREVIEW · MORE TO COME
        </p>
      </div>
    </section>
  );
}
