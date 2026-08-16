import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [firstEpisode, setFirstEpisode] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const headingRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setFirstEpisode(null);

    fetch(`https://rickandmortyapi.com/api/character/${id}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch character");
        return res.json();
      })
      .then((data) => {
        setCharacter(data);
        setStatus("success");
        if (data.episode && data.episode.length > 0) {
          fetch(data.episode[0], { signal: controller.signal })
            .then((res) => res.json())
            .then((ep) => setFirstEpisode(ep.name))
            .catch(() => {});
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [id, retryCount]);

  useEffect(() => {
    if (status !== "loading") headingRef.current?.focus();
  }, [status]);

  if (status === "loading") return <p>Loading character...</p>;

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

  if (!character) return <p>Character not found.</p>;

 const infoRow = (label, value) => (
    <p style={{ margin: "0.4rem 0" }}>
      <strong style={{ color: "#4ecca3" }}>{label}:</strong> {value}
    </p>
  );

  return (
    <div style={{ textAlign: "center" }}>
      <img
        src={character.image}
        alt={character.name}
        width="200"
        height="200"
        loading="lazy"
        style={{ borderRadius: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
      />
      <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
        {character.name}
      </h1>
      <p
        style={{
          display: "inline-block",
          background: character.status === "Alive" ? "#e3f8e3" : "#fde3e3",
          color: character.status === "Alive" ? "#217a21" : "#a12525",
          padding: "0.3rem 0.8rem",
          borderRadius: "999px",
          fontWeight: 600,
        }}
      >
        {character.status}
      </p>

      <div
        style={{
          textAlign: "left",
          maxWidth: "300px",
          margin: "1rem auto 0",
          background: "#1b2340",
          border: "1px solid rgba(160, 132, 245, 0.3)",
          borderRadius: "12px",
          padding: "1rem 1.2rem",
          color: "#e4e9f5",
        }}
      >
        {infoRow("Species", character.species)}
        {infoRow("Gender", character.gender)}
        {infoRow("Origin", character.origin.name)}
        {infoRow("Location", character.location.name)}
        {infoRow("First episode", firstEpisode || "Loading...")}
      </div>
    </div>
  );
}

export default Detail;