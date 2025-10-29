import { useEffect, useState, useCallback } from "react";
import AdviceCard from "./components/AdviceCard.jsx";
import Loader from "./components/Loader.jsx";
import ErrorBox from "./components/ErrorBox.jsx";
import "./App.css";

const API_URL = "https://api.adviceslip.com/advice";

export default function App() {
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [queryId, setQueryId] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  const fetchAdvice = useCallback(async (endpoint) => {
    setLoading(true);
    setError("");
    try {
      // Add timestamp to bypass API caching, no custom headers (avoids CORS error)
      const url = `${endpoint}${endpoint.includes("?") ? "&" : "?"}ts=${Date.now()}`;
      const res = await fetch(url, { mode: "cors" });
      if (!res.ok) throw new Error(`Network error: ${res.status}`);

      const json = await res.json();
      if (!json.slip) {
        const msg = json?.message?.text || "Failed to load advice.";
        throw new Error(msg);
      }
      setAdvice(json.slip);
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setAdvice(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch advice when component mounts or reloadTick changes
  useEffect(() => {
    fetchAdvice(API_URL);
  }, [fetchAdvice, reloadTick]);

  const handleSearchById = async (e) => {
    e.preventDefault();
    if (!queryId.trim()) return;
    fetchAdvice(`${API_URL}/${encodeURIComponent(queryId.trim())}`);
  };

  return (
    <div className="container">
      <header>
        <h1>Advice Slip</h1>
        <p className="subtitle">
          Random advice with proper loading and error states
        </p>
      </header>

      <section className="cardArea">
        {loading && <Loader />}
        {!loading && error && <ErrorBox message={error} />}
        {!loading && !error && advice && (
          <AdviceCard id={advice.id} text={advice.advice} />
        )}
      </section>

      <section className="controls">
        <button
          className="btn"
          onClick={() => setReloadTick((t) => t + 1)}
          aria-label="Get new advice"
        >
          New Advice
        </button>

        <form className="search" onSubmit={handleSearchById}>
          <input
            type="number"
            min="1"
            placeholder="Search by ID (optional)"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
          />
          <button className="btn" type="submit">
            Fetch ID
          </button>
        </form>
      </section>

      <footer>
        <small>
          Data from{" "}
          <a
            href="https://api.adviceslip.com"
            target="_blank"
            rel="noreferrer"
          >
            Advice Slip API
          </a>
        </small>
      </footer>
    </div>
  );
}
