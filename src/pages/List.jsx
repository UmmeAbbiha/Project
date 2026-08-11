import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function List() {
  const [characters, setCharacters] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);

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
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [retryCount]);

  if (status === "loading") return <p>Loading characters...</p>;

  if (status === "error")
    return (
      <div>
        <p>Something went wrong.</p>
        <button onClick={() => setRetryCount((c) => c + 1)}>Retry</button>
      </div>
    );

  if (characters.length === 0) return <p>No characters found.</p>;

  return (
    <div>
      <h1>Characters</h1>
      <ul>
        {characters.map((char) => (
          <li key={char.id}>
            <Link to={`/list/${char.id}`}>{char.name} — {char.species}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;