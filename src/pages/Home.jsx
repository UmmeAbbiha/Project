import { useEffect, useRef } from "react";

function Home() {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div>
      <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>Home</h1>
      <p>Welcome to my app.</p>
    </div>
  );
}

export default Home;