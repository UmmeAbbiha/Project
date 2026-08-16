import { useEffect, useRef, useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [character, setCharacter] = useState("");
  const [reason, setReason] = useState("");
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
    if (!character.trim()) newErrors.character = "Please enter a character name.";
    if (!reason.trim()) {
      newErrors.reason = "Tell us why you like them.";
    } else if (reason.trim().length < 10) {
      newErrors.reason = "Please write a bit more (10+ characters).";
    }
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStatus("pending");
    setTimeout(() => setStatus("success"), 1200);
  }

  const inputWrapStyle = {
    display: "flex",
    alignItems: "flex-start",
    background: "#d9d9d9",
    borderRadius: "6px",
    padding: "0.7rem 1rem",
    marginBottom: "1rem",
    gap: "0.7rem",
  };

  const inputStyle = {
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: "1rem",
    width: "100%",
    minHeight: "28px",
    fontFamily: "inherit",
    resize: "vertical",
  };

  if (status === "success") {
    return (
      <p>
        🎉 Thanks, {name}! We've added <strong>{character}</strong> to the favorites list.
      </p>
    );
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "1rem 0" }}>
      <div style={{ width: "100%", maxWidth: "340px" }}>
        <h1
          ref={headingRef}
          tabIndex={-1}
          style={{
            outline: "none",
            textAlign: "center",
            color: "#a084f5",
            letterSpacing: "2px",
            fontWeight: 400,
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          Favorite Character
        </h1>

        <div
          style={{
            background: "#1b2e35",
            border: "1px solid rgba(160, 132, 245, 0.3)",
            borderRadius: "12px",
            padding: "1.5rem",
            boxShadow: "0 0 25px rgba(160, 132, 245, 0.15)",
          }}
        >
          <form onSubmit={handleSubmit}>
            <label htmlFor="name" style={{ color: "#eee", fontSize: "0.85rem" }}>
              Your name
            </label>
            <div style={inputWrapStyle}>
              <span>👤</span>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                style={inputStyle}
                placeholder="Your name"
              />
            </div>
            {errors.name && (
              <p style={{ color: "#ff8a8a", marginTop: "-0.5rem" }}>{errors.name}</p>
            )}

            <label htmlFor="email" style={{ color: "#eee", fontSize: "0.85rem" }}>
              Email
            </label>
            <div style={inputWrapStyle}>
              <span>✉️</span>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                style={inputStyle}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p style={{ color: "#ff8a8a", marginTop: "-0.5rem" }}>{errors.email}</p>
            )}

            <label htmlFor="character" style={{ color: "#eee", fontSize: "0.85rem" }}>
              Character name
            </label>
            <div style={inputWrapStyle}>
              <span>⭐</span>
              <input
                id="character"
                type="text"
                value={character}
                onChange={(e) => {
                  setCharacter(e.target.value);
                  setErrors((prev) => ({ ...prev, character: undefined }));
                }}
                style={inputStyle}
                placeholder="e.g. Rick Sanchez"
              />
            </div>
            {errors.character && (
              <p style={{ color: "#ff8a8a", marginTop: "-0.5rem" }}>{errors.character}</p>
            )}

            <label htmlFor="reason" style={{ color: "#eee", fontSize: "0.85rem" }}>
              Why do you like them?
            </label>
            <div style={inputWrapStyle}>
              <span>💬</span>
              <textarea
                id="reason"
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setErrors((prev) => ({ ...prev, reason: undefined }));
                }}
                style={{ ...inputStyle, minHeight: "70px" }}
                placeholder="Tell us a bit..."
              />
            </div>
            {errors.reason && (
              <p style={{ color: "#ff8a8a", marginTop: "-0.5rem" }}>{errors.reason}</p>
            )}

            <button
              type="submit"
              disabled={status === "pending"}
              style={{
                width: "100%",
                minHeight: "44px",
                marginTop: "0.5rem",
                background: status === "pending" ? "#5a7d80" : "#6fa3a8",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "1rem",
                letterSpacing: "1px",
                cursor: status === "pending" ? "default" : "pointer",
              }}
            >
              {status === "pending" ? "SUBMITTING..." : "SUBMIT"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Form;