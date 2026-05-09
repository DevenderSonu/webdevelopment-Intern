import { useState } from "react";

export default function Hero() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;

    if (!name) {
      setMessage("Please enter your name");
      return;
    }

    setMessage(`Welcome ${name} 🚀`);
  };

  return (
    <div className="hero-container">
      {/* LEFT SIDE */}
      <div className="hero-left">
        <h1>
          Let’s Get <span>Started</span>
        </h1>

        <p>
          Enter your name and submit
          to see how React works inside Astro.
        </p>

        <form onSubmit={handleSubmit} className="hero-form">
          <input
            type="text"
            name="name"
            placeholder="Enter name"
          />

          <button type="submit">
            Submit
          </button>
        </form>

        <p className="message">
          {message}
        </p>

        <div className="info-card">
          <h3>React + Astro</h3>

          <p>
            Building fast, modern and interactive
            web experiences.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hero-right">
        <img
          src="/images/hero.png"
          alt="Hero"
        />
      </div>
    </div>
  );
}
