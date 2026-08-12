import { useEffect, useRef, useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email.";
    }
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setStatus("pending");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  }

  if (status === "success") {
    return <p>Thanks, {name}! Your submission was received.</p>;
  }

  return (
    <div>
      <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>Form</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="name">Name</label>
          <br />
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ minHeight: "44px", padding: "0.5rem", width: "100%", maxWidth: "300px" }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="email">Email</label>
          <br />
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ minHeight: "44px", padding: "0.5rem", width: "100%", maxWidth: "300px" }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <button
          type="submit"
          disabled={status === "pending"}
          style={{ minHeight: "44px", padding: "0.5rem 1.5rem" }}
        >
          {status === "pending" ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default Form;