"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { runCommand } from "@/lib/commands";
import TerminalOutput, { OutputEntry } from "./TerminalOutput";
import CommandSuggestions from "./CommandSuggestions";

const WELCOME: React.ReactNode = (
  <div>
    <div className="line-fade-in" style={{ color: "var(--cyan)", fontWeight: 700 }}>
      <pre style={{ lineHeight: 1.3, margin: 0 }}>{` __   __ ____  
 \\ \\ / /|  _ \\ 
  \\ V / | |_) |
   \\_/  |  __/ 
        |_|    `}</pre>
    </div>
    <div className="line-fade-in" style={{ marginTop: "0.5rem" }}>
      <span style={{ color: "var(--green)", fontWeight: 700 }}>Vedant Pandya</span>
      <span style={{ color: "var(--text-muted)" }}> — AI Product Engineer</span>
    </div>
    <div className="line-fade-in" style={{ marginTop: "0.25rem", color: "var(--text-muted)" }}>
      Type <span style={{ color: "var(--cyan)" }}>&apos;help&apos;</span> to see available commands.
      Use <span style={{ color: "var(--cyan)" }}>↑↓</span> for history, <span style={{ color: "var(--cyan)" }}>Tab</span> to autocomplete.
    </div>
  </div>
);

let idCounter = 0;
const uid = () => String(++idCounter);

export default function TerminalWindow() {
  const [entries, setEntries] = useState<OutputEntry[]>([
    { id: uid(), output: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [historyList, setHistoryList] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestion, setSuggestion] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const COMMAND_NAMES = [
    "help", "about", "experience", "projects", "skills", "contact",
    "neofetch", "whoami", "ls", "cat resume.pdf", "clear", "history",
    "date", "echo", "pwd", "uname", "sudo hire vedant",
  ];

  const getAutocomplete = useCallback((val: string): string => {
    if (!val) return "";
    const match = COMMAND_NAMES.find((c) => c.startsWith(val.toLowerCase()) && c !== val.toLowerCase());
    return match ? match.slice(val.length) : "";
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    setHistoryIndex(-1);
    setSuggestion(getAutocomplete(val));
  };

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    const result = runCommand(trimmed, historyList);

    if (result.clear) {
      setEntries([]);
      setInput("");
      setSuggestion("");
      return;
    }

    const newEntry: OutputEntry = {
      id: uid(),
      command: trimmed,
      output: result.output,
    };

    setEntries((prev) => [...prev, newEntry]);

    if (trimmed) {
      setHistoryList((prev) => {
        const filtered = prev.filter((h) => h !== trimmed);
        return [...filtered, trimmed];
      });
    }

    setInput("");
    setSuggestion("");
    setHistoryIndex(-1);
  }, [historyList]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (suggestion) {
        const completed = input + suggestion;
        setInput(completed);
        setSuggestion(getAutocomplete(completed));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyList.length === 0) return;
      const newIndex = historyIndex === -1 ? historyList.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(historyList[newIndex]);
      setSuggestion("");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const newIndex = historyIndex + 1;
      if (newIndex >= historyList.length) {
        setHistoryIndex(-1);
        setInput("");
        setSuggestion("");
      } else {
        setHistoryIndex(newIndex);
        setInput(historyList[newIndex]);
        setSuggestion("");
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
      setInput("");
      setSuggestion("");
    } else if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      setEntries((prev) => [
        ...prev,
        { id: uid(), command: input, output: null },
      ]);
      setInput("");
      setSuggestion("");
      setHistoryIndex(-1);
    }
  };

  const handleSuggestionClick = (cmd: string) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div
      style={{
        width: "min(900px, 96vw)",
        height: "min(680px, 90vh)",
        display: "flex",
        flexDirection: "column",
        background: "rgba(13, 17, 23, 0.97)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 25px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(48,54,61,0.5)",
        backdropFilter: "blur(12px)",
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 16px",
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
          userSelect: "none",
        }}
      >
        <div style={{ display: "flex", gap: "6px" }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            color: "var(--text-muted)",
            fontSize: "13px",
          }}
        >
          vedant@portfolio:~
        </div>
      </div>

      {/* Output area */}
      <div
        ref={outputRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1rem",
          fontSize: "13px",
          lineHeight: "1.7",
        }}
      >
        <TerminalOutput entries={entries} />
        <div ref={bottomRef} />
      </div>

      {/* Input line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "0.5rem 1rem",
          borderTop: "1px solid var(--border)",
          background: "rgba(22, 27, 34, 0.5)",
          flexShrink: 0,
          gap: "0.5rem",
          position: "relative",
        }}
      >
        <span className="t-green" style={{ whiteSpace: "nowrap", userSelect: "none", fontSize: "13px" }}>
          vedant@portfolio:~$
        </span>
        <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center" }}>
          {/* Ghost autocomplete */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              pointerEvents: "none",
              fontSize: "13px",
              fontFamily: "inherit",
              whiteSpace: "pre",
            }}
          >
            <span style={{ color: "transparent" }}>{input}</span>
            <span style={{ color: "var(--text-muted)", opacity: 0.5 }}>{suggestion}</span>
          </div>
          <input
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--cyan)",
              fontFamily: "inherit",
              fontSize: "13px",
              caretColor: "var(--green)",
              width: "100%",
              position: "relative",
              zIndex: 1,
            }}
          />
        </div>
      </div>

      {/* Suggestions bar */}
      <CommandSuggestions onCommand={handleSuggestionClick} />
    </div>
  );
}
