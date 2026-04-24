"use client";

import React from "react";

export interface OutputEntry {
  id: string;
  command?: string;
  output: React.ReactNode;
}

interface Props {
  entries: OutputEntry[];
}

export default function TerminalOutput({ entries }: Props) {
  return (
    <div className="terminal-output">
      {entries.map((entry) => (
        <div key={entry.id} style={{ marginBottom: "0.5rem" }}>
          {entry.command !== undefined && (
            <div className="line-fade-in" style={{ display: "flex", gap: "0.5rem" }}>
              <span className="t-green" style={{ userSelect: "none" }}>vedant@portfolio:~$</span>
              <span className="t-cyan">{entry.command}</span>
            </div>
          )}
          {entry.output && (
            <div style={{ marginTop: "0.25rem", paddingLeft: "0" }}>
              {entry.output}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
