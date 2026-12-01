import React from "react";

const logos = {
  "React.js": "react",
  JavaScript: "javascript",
  HTML5: "html5",
  CSS3: "css3",
  "Tailwind CSS": "tailwindcss",
  Bootstrap: "bootstrap",
  "Node.js": "nodejs",
  "Express.js": "express",
  MongoDB: "mongodb",
  SQL: "mysql",
  MySQL: "mysql",
  FastAPI: "fastapi",
  "JWT Authentication": "jwt",
  Docker: "docker",
  Kubernetes: "kubernetes",
  Git: "git",
  GitHub: "github",
  Postman: "postman",
  AWS: "aws",
  Vercel: "vercel",
  Railway: "railway",
  "VS Code": "vscode",
  "C/C++": "cplusplus",
  Java: "java",
  "GitHub Copilot": "githubcopilot",
  ChatGPT: "openai",
  Claude: "claude",
  "Socket.io": "socketio",
  WebRTC: "webrtc",
  ESP32: "esp32",
  OpenCV: "opencv"
};

const symbols = {
  "REST APIs": "M4 8h5v8H4z M15 8h5v8h-5z M9 12h6 M7 4v4 M17 16v4",
  "CI/CD Pipelines": "M4 5h6v6H4z M14 13h6v6h-6z M10 8h7v5 M7 11v5h7",
  "Data Structures & Algorithms":
    "M9 3h6v5H9z M2 16h6v5H2z M16 16h6v5h-6z M12 8v4 M5 16v-4h14v4",
  "Object-Oriented Programming":
    "M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 5 8-5 M12 12v9",
  "Computer Networks":
    "M8 3h8v6H8z M2 16h7v5H2z M15 16h7v5h-7z M12 9v4 M5 16v-3h14v3",
  "Computer Vision":
    "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  "Embedded Systems":
    "M6 6h12v12H6z M9 9h6v6H9z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4",
  "Prompt Engineering": "M4 5h16v12H9l-5 4z M8 9l3 2-3 2 M13 13h3"
};

export default function ToolkitIcon({name}) {
  if (logos[name]) {
    return (
      <span className="toolkit-logo" aria-hidden="true">
        <img
          src={`${process.env.PUBLIC_URL}/toolkit/${logos[name]}.svg`}
          alt=""
          width="36"
          height="36"
        />
      </span>
    );
  }
  return (
    <span className="toolkit-logo toolkit-concept" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={symbols[name] || "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"} />
      </svg>
    </span>
  );
}
