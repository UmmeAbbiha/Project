import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function List() {
  const [characters, setCharacters] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const [search, setSearch] = useState("");
  const [flippedId, setFlippedId] = useState(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    fetch("https://rickandmortyapi.com/api/character", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch characters");
        return res.json();
      })
      .then((data) => {
        setCharacters(data.results);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [retryCount]);

  useEffect(() => {
    if (status !== "loading") headingRef.current?.focus();
  }, [status]);

  if (status === "loading") return <p>Loading characters...</p>;

  if (status === "error")
    return (
      <div>
        <p>Something went wrong.</p>
        <button
          onClick={() => setRetryCount((c) => c + 1)}
          style={{
            background: "#ffb894",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "0.6rem 1.2rem",
            cursor: "pointer",
            minHeight: "44px",
          }}
        >
          Retry
        </button>
      </div>
    );

  if (characters.length === 0) return <p>No characters found.</p>;

  const filtered = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor = (s) => {
    if (s === "Alive") return "#2ecc71";
    if (s === "Dead") return "#e74c3c";
    return "#95a5a6";
  };

  return (
    <div>
      <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
        Characters
      </h1>

      <input
        type="text"
        placeholder="Search a character..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search characters"
        style={{
          width: "100%",
          maxWidth: "720px",
          padding: "0.7rem 1rem",
          borderRadius: "999px",
          border: "1px solid #ccc",
          marginBottom: "1.5rem",
          fontSize: "1rem",
          minHeight: "44px",
        }}
      />

      {filtered.length === 0 ? (
        <p>No characters match "{search}".</p>
      ) : (
        <div
          style={{
            display: "grid",
           gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
gap: "1.5rem 1rem",
          }}
        >
          {filtered.map((char) => {
            const isFlipped = flippedId === char.id;
            return (
              <div key={char.id} style={{ perspective: "1000px", height: "280px" }}>
                <div
                  onClick={() => setFlippedId(isFlipped ? null : char.id)}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",
                    transition: "transform 0.6s",
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      backfaceVisibility: "hidden",
                      background: "#151b30",
                      border: "1px solid rgba(78, 204, 163, 0.3)",
                      borderRadius: "12px",
                      padding: "0.75rem",
                      boxShadow: "0 0 15px rgba(78, 204, 163, 0.1)",
                      transition: "box-shadow 0.2s",
                      color: "#e4e9f5",
                    }}
                   onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 25px rgba(78, 204, 163, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 15px rgba(78, 204, 163, 0.1)";
                    }}
                  >
                  
                    <img
                      src={char.image}
                      alt={char.name}
                      width="100%"
                      style={{ borderRadius: "8px", display: "block", marginBottom: "0.5rem" }}
                      loading="lazy"
                    />
                    <strong>{char.name}</strong>
                    <br />
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "#666" }}>
                      <span
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: statusColor(char.status),
                          display: "inline-block",
                        }}
                      />
                      {char.status} — {char.species}
                    </span>
                  <p style={{ fontSize: "0.75rem", color: "#7a86a8", marginTop: "0.8rem" }}>
  Tap for details
</p>
                  </div>
{/* Back */}
                  <div
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: "#1b2340",
                      border: "1px solid rgba(160, 132, 245, 0.4)",
                      borderRadius: "12px",
                      padding: "1rem",
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      color: "#e4e9f5",
                    }}
                  >
                    <strong style={{ marginBottom: "0.5rem", color: "#a084f5" }}>
                      {char.name}
                    </strong>
                    <p style={{ margin: "0.2rem 0", fontSize: "0.9rem" }}>
                      <strong style={{ color: "#4ecca3" }}>Status:</strong> {char.status}
                    </p>
                    <p style={{ margin: "0.2rem 0", fontSize: "0.9rem" }}>
                      <strong style={{ color: "#4ecca3" }}>Species:</strong> {char.species}
                    </p>
                    <p style={{ margin: "0.2rem 0", fontSize: "0.9rem" }}>
                      <strong style={{ color: "#4ecca3" }}>Gender:</strong> {char.gender}
                    </p>
                    <p style={{ margin: "0.2rem 0", fontSize: "0.9rem" }}>
                      <strong style={{ color: "#4ecca3" }}>Origin:</strong> {char.origin.name}
                    </p>
                    <p style={{ margin: "0.2rem 0", fontSize: "0.9rem" }}>
                      <strong style={{ color: "#4ecca3" }}>Location:</strong> {char.location.name}
                    </p>
                    <Link
                      to={`/list/${char.id}`}
                      onClick={(e) => e.stopPropagation()}
                      style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}
                    >
                      View full page →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default List;