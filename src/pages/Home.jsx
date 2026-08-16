import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const headingRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "1rem 0" }}>
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          perspective: "1000px",
          width: "300px",
          height: "180px",
          margin: "0 auto 0.5rem",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transition: "transform 0.6s",
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
         {/* Front */}
          <div
            className="glow-card"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #14324a, #1e5a4f)",
              border: "1px solid #4ecca3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <h1
              ref={headingRef}
              tabIndex={-1}
              style={{ outline: "none", color: "#8effd4", margin: 0 }}
            >
              Rick and Morty
            </h1>
          </div>
          {/* Back */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #2b1e4a, #4a2e6a)",
              border: "1px solid #a084f5",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px rgba(160, 132, 245, 0.25)",
              padding: "1.2rem",
              textAlign: "center",
            }}
          >
            <p style={{ margin: 0, color: "#d8c9ff", fontSize: "0.9rem" }}>
              A genius scientist and his anxious grandson zip between wild
              dimensions in a beat-up ship, dragging chaos wherever they land.
            </p>
          </div>
        </div>
      </div>

      <p style={{ color: "#6b7a99", fontSize: "0.85rem", margin: "0 0 1.5rem" }}>
        ✦ tap the card to flip ✦
      </p>

      <p style={{ color: "#b8c1d9", maxWidth: "420px", margin: "0 auto 1.5rem" }}>
        Browse a full cast of Rick and Morty characters, check out their
        details, and try the sign-up form.
      </p>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Link
          to="/list"
          style={{
            background: "#4ecca3",
            color: "#0b1220",
            padding: "0.7rem 1.4rem",
            borderRadius: "8px",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Browse Characters
        </Link>
        <Link
          to="/form"
          style={{
            background: "rgba(160, 132, 245, 0.15)",
            color: "#c9b3ff",
            padding: "0.7rem 1.4rem",
            borderRadius: "8px",
            fontWeight: 700,
            textDecoration: "none",
            border: "1px solid #a084f5",
          }}
        >
          Go to Form
        </Link>
      </div>
    </div>
  );
}

export default Home;