import MacWindow from "./MacWindow";
import Terminal from "react-console-emulator";
import "./cli.scss";

const Cli = ({ windowName, setWindowsState }) => {
  const commands = {
    about: {
      description: "Information about me",
      usage: "about",
      fn: () => `
KULDIP MALI
Frontend and Full Stack Developer

I am a passionate developer focused on building
modern, responsive, and user-friendly web applications.

Primary focus:
- React based interfaces
- Clean UI and smooth UX
- Scalable backend integration

Type 'skills' or 'projects' to continue.
      `,
    },

    skills: {
      description: "List technical skills",
      usage: "skills",
      fn: () => `
TECHNICAL SKILLS

Frontend
  React.js
  JavaScript (ES6+)
  HTML5
  CSS3
  Sass
  TypeScript

Backend
  Node.js
  Express.js
  MongoDB

Tools and Practices
  Git and GitHub
  VS Code
  Posstman
  REST APIs
      `,
    },

    projects: {
      description: "Show portfolio projects",
      usage: "projects",
      fn: () => `
PROJECTS

Mac OS Portfolio
  Interactive portfolio inspired by macOS UI
  Built using React and modern CSS

CLI Terminal Portfolio
  Custom terminal emulator with commands
  Designed for developer-focused presentation

Spotify Clone
  Music streaming user interface
  Focused on layout and responsiveness

GitHub Viewer
  GitHub profile and repository explorer
  Uses GitHub public APIs

Resume Builder
  Dynamic resume generation tool

Note Taking App
  Simple and fast note management system

Use 'contact' to connect with me.
      `,
    },

    contact: {
      description: "Contact information",
      usage: "contact",
      fn: () => `
CONTACT INFORMATION

Email
  kuldip@example.com

LinkedIn
  linkedin.com/in/kuldipmali

GitHub
  github.com/kuldipmali

Phone
  +1 (555) 123-4567

Available for collaboration and opportunities.
      `,
    },
  };

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState} width="50vw" height="60vh">
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={`
WELCOME TO KULDIP MALI PORTFOLIO TERMINAL

Available commands:
  about
  skills
  projects
  experience
  education
  contact

Type a command to get started.
`}
          promptLabel="kuldipmali:~$ "
          promptLabelStyle={{ color: "#4ade80" }}
        />
      </div>
    </MacWindow>
  );
};

export default Cli;