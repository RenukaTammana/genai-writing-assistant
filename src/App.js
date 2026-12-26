
import React, { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [action, setAction] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const tools = [
    "Improve Grammar",
    "Rewrite",
    "Summarize",
    "Change Tone"
  ];

  const handleGenerate = async (tool) => {
    setAction(tool);
    setResult("");
    setCopied(false);

    if (text.trim() === "") {
      setResult("Please enter some text first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://preceding-accomplished-ministry-identifier.trycloudflare.com/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            text: text,
            action: tool
          })
        }
      );

      if (!response.ok) {
        throw new Error("Something went wrong.");
      }

      const data = await response.json();
      setResult(data.result);

    } catch (error) {
      setResult("Unable to connect to AI server.");
    } finally {
      setLoading(false);
    }
  };

  // Copy AI output
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch (error) {
      setCopied(false);
      alert("Unable to copy. Please check clipboard permissions.");
    }
  };

  // Clear input and output
  const handleClear = () => {
    setText("");
    setResult("");
    setAction("");
    setCopied(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={styles.heading}>
          AI Writing Assistant
        </h1>

        <p style={styles.subtitle}>
          Write smarter, faster, and better with AI
        </p>

        <textarea
          style={styles.textarea}
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div style={styles.buttons}>
          {tools.map((tool) => (
            <button
              key={tool}
              style={styles.button}
              onClick={() => handleGenerate(tool)}
              disabled={loading}
            >
              {tool}
            </button>
          ))}
        </div>

        <div style={styles.result}>
          <h3>AI Output</h3>

          {action && (
            <p>
              <strong>Selected Action:</strong> {action}
            </p>
          )}

          <p style={styles.output}>
            {loading
              ? "Processing..."
              : result || "Your result will appear here."}
          </p>

          <div style={styles.buttons}>
            <button
              style={styles.copyButton}
              onClick={handleCopy}
              disabled={!result || loading || result === "Please enter some text first."}
            >
              {copied ? "Copied!" : "Copy Output"}
            </button>

            <button
              style={styles.clearButton}
              onClick={handleClear}
              disabled={loading}
            >
              Clear Text
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif"
  },

  card: {
    maxWidth: "750px",
    margin: "auto",
    padding: "30px",
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
  },

  heading: {
    textAlign: "center",
    color: "#6c5ce7"
  },

  subtitle: {
    textAlign: "center",
    color: "#666"
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    height: "160px",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "16px",
    resize: "vertical"
  },

  buttons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px"
  },

  button: {
    padding: "12px 18px",
    background: "#6c5ce7",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  copyButton: {
    padding: "12px 18px",
    background: "#0984e3",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  clearButton: {
    padding: "12px 18px",
    background: "#d63031",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  result: {
    marginTop: "30px",
    padding: "20px",
    background: "#f5f5ff",
    borderRadius: "12px",
    minHeight: "120px"
  },

  output: {
    whiteSpace: "pre-wrap",
    lineHeight: "1.6"
  }
};
