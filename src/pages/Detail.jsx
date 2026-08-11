import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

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
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [id, retryCount]);

  if (status === "loading") return <p>Loading character...</p>;

  if (status === "error")
    return (
      <div>
        <p>Something went wrong.</p>
        <button onClick={() => setRetryCount((c) => c + 1)}>Retry</button>
      </div>
    );

  if (!character) return <p>Character not found.</p>;

  return (
    <div>
      <img src={character.image} alt={character.name} width="200" />
      <h1>{character.name}</h1>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Origin: {character.origin.name}</p>
    </div>
  );
}

export default Detail;