"use client";

interface Props {
  onCommand: (cmd: string) => void;
}

const SUGGESTIONS = ["help", "about", "experience", "projects", "skills", "contact", "neofetch", "ls", "whoami"];

export default function CommandSuggestions({ onCommand }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        padding: "0.5rem 1rem",
        borderTop: "1px solid var(--border)",
        background: "rgba(22, 27, 34, 0.8)",
      }}
    >
      <span style={{ color: "var(--text-muted)", fontSize: "12px", alignSelf: "center" }}>quick:</span>
      {SUGGESTIONS.map((cmd) => (
        <button
          key={cmd}
          onClick={() => onCommand(cmd)}
          style={{
            background: "rgba(48, 54, 61, 0.6)",
            border: "1px solid var(--border)",
            color: "var(--cyan)",
            fontFamily: "inherit",
            fontSize: "12px",
            padding: "2px 10px",
            borderRadius: "4px",
            cursor: "pointer",
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLButtonElement).style.background = "rgba(88, 166, 255, 0.15)";
            (e.target as HTMLButtonElement).style.borderColor = "var(--cyan)";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLButtonElement).style.background = "rgba(48, 54, 61, 0.6)";
            (e.target as HTMLButtonElement).style.borderColor = "var(--border)";
          }}
        >
          {cmd}
        </button>
      ))}
    </div>
  );
}
