import React from "react";
import { profile, skills, experience, projects, education } from "./data";

export type CommandOutput = React.ReactNode;

export interface CommandResult {
  output: CommandOutput;
  clear?: boolean;
}

const Line = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`line-fade-in ${className}`}>{children}</div>
);

const Br = () => <div className="line-fade-in">&nbsp;</div>;

function helpOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">Available commands:</span></Line>
      <Br />
      <Line><span className="t-cyan">  about         </span><span className="t-muted">→ Learn about Vedant</span></Line>
      <Line><span className="t-cyan">  experience    </span><span className="t-muted">→ Work history</span></Line>
      <Line><span className="t-cyan">  projects      </span><span className="t-muted">→ Featured projects</span></Line>
      <Line><span className="t-cyan">  skills        </span><span className="t-muted">→ Technical skills</span></Line>
      <Line><span className="t-cyan">  contact       </span><span className="t-muted">→ Get in touch</span></Line>
      <Line><span className="t-cyan">  neofetch      </span><span className="t-muted">→ System info</span></Line>
      <Line><span className="t-cyan">  whoami        </span><span className="t-muted">→ Current user</span></Line>
      <Line><span className="t-cyan">  ls            </span><span className="t-muted">→ List directory</span></Line>
      <Line><span className="t-cyan">  cat resume.pdf</span><span className="t-muted">→ View resume</span></Line>
      <Line><span className="t-cyan">  history       </span><span className="t-muted">→ Command history</span></Line>
      <Line><span className="t-cyan">  date          </span><span className="t-muted">→ Current date/time</span></Line>
      <Line><span className="t-cyan">  echo [text]   </span><span className="t-muted">→ Print text</span></Line>
      <Line><span className="t-cyan">  clear         </span><span className="t-muted">→ Clear terminal</span></Line>
      <Line><span className="t-cyan">  sudo hire vedant</span><span className="t-muted">→ 👀</span></Line>
      <Br />
      <Line><span className="t-muted">Tip: Use ↑↓ for history, Tab for autocomplete</span></Line>
    </div>
  );
}

function aboutOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">┌─ About Vedant Pandya ──────────────────────────────┐</span></Line>
      <Line><span className="t-yellow t-bold">│</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-cyan t-bold">{profile.name}</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-green">{profile.title}</span> · <span className="t-muted">{profile.subtitle}</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-muted">📍 {profile.location}</span></Line>
      <Line><span className="t-yellow t-bold">│</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-text">{profile.summary}</span></Line>
      <Line><span className="t-yellow t-bold">│</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-muted">Education:</span> <span>{education.degree}</span></Line>
      <Line><span className="t-yellow t-bold">│</span>  <span className="t-muted">           </span> <span>{education.university} · CGPA {education.cgpa}</span></Line>
      <Line><span className="t-yellow t-bold">│</span></Line>
      <Line><span className="t-yellow t-bold">└────────────────────────────────────────────────────┘</span></Line>
    </div>
  );
}

function experienceOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">Work Experience</span></Line>
      <Br />
      {experience.map((job) => (
        <div key={job.id}>
          <Line><span className="t-cyan">┌─ {job.company} {"─".repeat(Math.max(0, 46 - job.company.length))}┐</span></Line>
          <Line><span className="t-cyan">│</span> <span className="t-bold">{job.role}</span><span className="t-muted">{" ".repeat(Math.max(1, 44 - job.role.length - job.period.length))}{job.period}</span> <span className="t-cyan">│</span></Line>
          <Line><span className="t-cyan">│</span> <span className="t-muted">{job.location}</span> <span className="t-cyan">│</span></Line>
          <Line><span className="t-cyan">│</span> <span className="t-cyan">│</span></Line>
          {job.highlights.slice(0, 4).map((h, i) => (
            <Line key={i}><span className="t-cyan">│</span> <span className="t-green">•</span> <span>{h}</span></Line>
          ))}
          <Line><span className="t-cyan">│</span></Line>
          <Line><span className="t-cyan">│</span> <span className="t-muted">Stack: </span><span className="t-purple">{job.stack.join(" · ")}</span></Line>
          <Line><span className="t-cyan">└{"─".repeat(50)}┘</span></Line>
          <Br />
        </div>
      ))}
    </div>
  );
}

function projectsOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">Featured Projects</span></Line>
      <Br />
      {projects.map((p) => (
        <div key={p.id}>
          <Line><span className="t-green">┌─ {p.icon} {p.name} {"─".repeat(Math.max(0, 44 - p.name.length))}┐</span></Line>
          <Line><span className="t-green">│</span> <span className="t-cyan t-bold">{p.tagline}</span></Line>
          <Line><span className="t-green">│</span></Line>
          <Line><span className="t-green">│</span> <span className="t-muted">{p.description}</span></Line>
          <Line><span className="t-green">│</span></Line>
          <Line><span className="t-green">│</span> <span className="t-yellow">Stats:</span></Line>
          {p.stats.map((s, i) => (
            <Line key={i}><span className="t-green">│</span>   <span className="t-cyan">{s.value}</span> <span className="t-muted">{s.label}</span></Line>
          ))}
          <Line><span className="t-green">│</span></Line>
          <Line><span className="t-green">│</span> <span className="t-yellow">Features:</span></Line>
          {p.features.slice(0, 3).map((f, i) => (
            <Line key={i}><span className="t-green">│</span>   <span className="t-green">✓</span> <span>{f}</span></Line>
          ))}
          <Line><span className="t-green">│</span></Line>
          <Line><span className="t-green">│</span> <span className="t-muted">Stack: </span><span className="t-purple">{p.stack.join(" · ")}</span></Line>
          <Line><span className="t-green">│</span> <span className="t-muted">GitHub: </span>
            <a className="t-link" href={p.github} target="_blank" rel="noopener noreferrer">{p.github}</a>
          </Line>
          <Line><span className="t-green">└{"─".repeat(50)}┘</span></Line>
          <Br />
        </div>
      ))}
    </div>
  );
}

function skillsOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">Technical Skills</span></Line>
      <Br />
      {Object.entries(skills).map(([category, items]) => (
        <div key={category}>
          <Line>
            <span className="t-cyan t-bold">{category.padEnd(16)}</span>
            <span className="t-green">{items.join("  ·  ")}</span>
          </Line>
        </div>
      ))}
      <Br />
    </div>
  );
}

function contactOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">Contact Vedant</span></Line>
      <Br />
      <Line><span className="t-muted">Email    </span>
        <a className="t-link" href={`mailto:${profile.email}`}>{profile.email}</a>
      </Line>
      <Line><span className="t-muted">LinkedIn </span>
        <a className="t-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a>
      </Line>
      <Line><span className="t-muted">GitHub   </span>
        <a className="t-link" href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a>
      </Line>
      <Line><span className="t-muted">Phone    </span><span>{profile.phone}</span></Line>
      <Br />
      <Line><span className="t-green">Open to full-time roles, freelance, and collaborations.</span></Line>
    </div>
  );
}

function neofetchOutput(): CommandOutput {
  const ascii = [
    " __   __ ____  ",
    " \\ \\ / /|  _ \\ ",
    "  \\ V / | |_) |",
    "   \\_/  |  __/ ",
    "        |_|    ",
  ];
  const info = [
    ["", ""],
    ["OS", "Portfolio v2.0"],
    ["Host", "vedant-portfolio.vercel.app"],
    ["Shell", "bash 5.2.0"],
    ["Terminal", "TerminalPortfolio"],
    ["Languages", "TypeScript · JavaScript · SQL"],
    ["Frontend", "React.js · Next.js · TailwindCSS"],
    ["Backend", "Node.js · Express.js · WebSockets"],
    ["Cloud", "AWS · Docker · GitHub Actions"],
    ["AI/LLM", "Vercel AI SDK · Prompt Engineering"],
    ["Uptime", "3+ years experience"],
    ["", ""],
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
        <div>
          {ascii.map((line, i) => (
            <Line key={i}><span className="t-cyan t-bold">{line}</span></Line>
          ))}
        </div>
        <div>
          {info.map(([key, val], i) =>
            key ? (
              <Line key={i}>
                <span className="t-green t-bold">{key.padEnd(12)}</span>
                <span className="t-muted">: </span>
                <span>{val}</span>
              </Line>
            ) : (
              <Br key={i} />
            )
          )}
        </div>
      </div>
    </div>
  );
}

function lsOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-cyan">drwxr-xr-x</span>  <span className="t-green">about/</span></Line>
      <Line><span className="t-cyan">drwxr-xr-x</span>  <span className="t-green">experience/</span></Line>
      <Line><span className="t-cyan">drwxr-xr-x</span>  <span className="t-green">projects/</span></Line>
      <Line><span className="t-cyan">drwxr-xr-x</span>  <span className="t-green">skills/</span></Line>
      <Line><span className="t-cyan">-rw-r--r--</span>  <span>resume.pdf</span></Line>
      <Line><span className="t-cyan">-rw-r--r--</span>  <span>README.md</span></Line>
    </div>
  );
}

function catResumeOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow t-bold">resume.pdf — Vedant Pandya</span></Line>
      <Br />
      <Line><span className="t-cyan t-bold">CONTACT</span></Line>
      <Line>  {profile.email} · {profile.phone}</Line>
      <Line>  {profile.linkedin}</Line>
      <Line>  {profile.github}</Line>
      <Br />
      <Line><span className="t-cyan t-bold">SUMMARY</span></Line>
      <Line>  {profile.summary}</Line>
      <Br />
      <Line><span className="t-cyan t-bold">EXPERIENCE</span></Line>
      {experience.map((job) => (
        <div key={job.id}>
          <Line>  <span className="t-green t-bold">{job.company}</span> — {job.role} <span className="t-muted">({job.period})</span></Line>
          {job.highlights.slice(0, 3).map((h, i) => (
            <Line key={i}>    <span className="t-muted">•</span> {h}</Line>
          ))}
        </div>
      ))}
      <Br />
      <Line><span className="t-cyan t-bold">EDUCATION</span></Line>
      <Line>  {education.university} — {education.degree}</Line>
      <Line>  CGPA: {education.cgpa} · {education.period}</Line>
      <Br />
      <Line><span className="t-cyan t-bold">SKILLS</span></Line>
      {Object.entries(skills).map(([cat, items]) => (
        <Line key={cat}>  <span className="t-muted">{cat}:</span> {items.join(", ")}</Line>
      ))}
    </div>
  );
}

function sudoHireOutput(): CommandOutput {
  return (
    <div>
      <Line><span className="t-yellow">[sudo] password for recruiter: </span><span className="t-muted">••••••••</span></Line>
      <Line><span className="t-green">✓ Authentication successful</span></Line>
      <Line><span className="t-green">✓ Checking availability... AVAILABLE</span></Line>
      <Line><span className="t-green">✓ Verifying skills... EXCEPTIONAL</span></Line>
      <Line><span className="t-green">✓ Permission granted.</span></Line>
      <Br />
      <Line><span className="t-cyan t-bold">Redirecting to contact...</span></Line>
      <Br />
      <Line><span className="t-muted">Email: </span><a className="t-link" href={`mailto:${profile.email}`}>{profile.email}</a></Line>
      <Line><span className="t-muted">LinkedIn: </span><a className="t-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a></Line>
      <Br />
      <Line><span className="t-purple">👀 Great choice. Vedant is excited to hear from you!</span></Line>
    </div>
  );
}

export const COMMANDS: Record<string, (args: string[], history: string[]) => CommandResult> = {
  help: () => ({ output: helpOutput() }),
  about: () => ({ output: aboutOutput() }),
  experience: () => ({ output: experienceOutput() }),
  projects: () => ({ output: projectsOutput() }),
  skills: () => ({ output: skillsOutput() }),
  contact: () => ({ output: contactOutput() }),
  neofetch: () => ({ output: neofetchOutput() }),
  whoami: () => ({ output: <Line><span className="t-green">vedant</span> — AI Product Engineer @ AvestaLabs.ai</Line> }),
  ls: () => ({ output: lsOutput() }),
  "cat resume.pdf": () => ({ output: catResumeOutput() }),
  "sudo hire vedant": () => ({ output: sudoHireOutput() }),
  date: () => ({ output: <Line>{new Date().toString()}</Line> }),
  clear: () => ({ output: null, clear: true }),
  history: (_args, hist) => ({
    output: (
      <div>
        {hist.map((cmd, i) => (
          <Line key={i}><span className="t-muted">{String(i + 1).padStart(4)}  </span>{cmd}</Line>
        ))}
      </div>
    ),
  }),
  echo: (args) => ({ output: <Line>{args.join(" ")}</Line> }),
  pwd: () => ({ output: <Line>/home/vedant/portfolio</Line> }),
  uname: () => ({ output: <Line>Portfolio v2.0 vedant-portfolio #1 SMP Next.js 15</Line> }),
};

export const COMMAND_NAMES = Object.keys(COMMANDS);

export function runCommand(input: string, history: string[]): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { output: null };

  const lower = trimmed.toLowerCase();

  // Check exact matches first (for multi-word commands)
  if (COMMANDS[lower]) {
    return COMMANDS[lower]([], history);
  }

  // Parse command + args
  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  // Handle "cat resume.pdf" style
  if (cmd === "cat" && args[0] === "resume.pdf") {
    return COMMANDS["cat resume.pdf"](args, history);
  }

  // Handle "sudo hire vedant"
  if (cmd === "sudo" && args.join(" ").toLowerCase() === "hire vedant") {
    return COMMANDS["sudo hire vedant"](args, history);
  }

  if (COMMANDS[cmd]) {
    return COMMANDS[cmd](args, history);
  }

  // ls with path
  if (cmd === "ls") {
    return COMMANDS["ls"](args, history);
  }

  return {
    output: (
      <Line>
        <span className="t-red">bash: {trimmed}: command not found</span>
        <span className="t-muted"> (type &apos;help&apos; for available commands)</span>
      </Line>
    ),
  };
}
