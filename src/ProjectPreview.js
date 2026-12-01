import React, {useState} from "react";

export default function ProjectPreview({image, title, kind = "demo"}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="repository-preview">
      {image && !failed ? (
        <img
          src={`${process.env.PUBLIC_URL}${image}`}
          alt={`${title} ${
            kind === "generated"
              ? "AI-generated project artwork"
              : kind === "demo"
              ? "demo screenshot"
              : "project preview"
          }`}
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="repository-preview-fallback">
          <img
            src={`${process.env.PUBLIC_URL}/toolkit/github.svg`}
            alt=""
            width="36"
            height="36"
          />
          <span>{title}</span>
        </div>
      )}
      <span className="repository-preview-label">
        {image && !failed
          ? kind === "generated"
            ? "AI project artwork"
            : kind === "demo"
            ? "Demo preview"
            : kind === "project"
            ? "Project preview"
            : "Repository preview"
          : "Source on GitHub"}
      </span>
    </div>
  );
}
