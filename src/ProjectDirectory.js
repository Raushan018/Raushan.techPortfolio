import React, {useEffect, useRef, useState} from "react";
import repositories from "./projectDirectory.json";
import {profile} from "./resumeData";
import "./ProjectDirectory.scss";
import ProjectPreview from "./ProjectPreview";

export default function ProjectDirectory() {
  const [search, setSearch] = useState("");
  const carouselRef = useRef(null);
  const query = search.trim().toLowerCase();
  const matches = repositories.filter(
    ({repository, title, summary, language}) =>
      [repository, title, summary, language]
        .join(" ")
        .toLowerCase()
        .includes(query)
  );

  useEffect(() => {
    const carousel = carouselRef.current;
    const scrollProjects = event => {
      if (event.ctrlKey) return;
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      const pixels =
        delta *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
          ? carousel.clientWidth
          : 1);
      const track = carousel.querySelector(".directory-track");
      const animation = track
        .getAnimations?.()
        .find(item => item.animationName === "directory-drift");
      if (animation) {
        const cycleWidth =
          track.firstElementChild.getBoundingClientRect().width;
        const duration = Number(animation.effect.getTiming().duration);
        if (!cycleWidth || !duration) return;
        event.preventDefault();
        const nextTime =
          Number(animation.currentTime || 0) + (pixels * duration) / cycleWidth;
        animation.currentTime = ((nextTime % duration) + duration) % duration;
      } else if (carousel.scrollWidth > carousel.clientWidth) {
        event.preventDefault();
        carousel.scrollLeft += pixels;
      }
    };
    carousel.addEventListener("wheel", scrollProjects, {passive: false});
    return () => carousel.removeEventListener("wheel", scrollProjects);
  }, []);

  return (
    <section
      id="project-directory"
      className="project-directory"
      aria-labelledby="directory-heading"
    >
      <div className="page-width">
        <div className="directory-header">
          <h2 id="directory-heading">Project directory</h2>
          <div className="directory-search">
            <label htmlFor="repository-search">Search projects</label>
            <input
              id="repository-search"
              type="search"
              value={search}
              placeholder="Project, repository, or language"
              onChange={event => setSearch(event.target.value)}
            />
          </div>
        </div>
        <p className="directory-count" role="status">
          {matches.length} of {repositories.length} public repositories
        </p>
      </div>
      <div className="directory-shell">
        <div
          ref={carouselRef}
          className={`directory-window${query ? " is-searching" : ""}`}
          tabIndex={0}
          role="region"
          aria-label="Continuously looping projects. Use the mouse wheel to browse, or focus to pause."
        >
          <div
            className="directory-track"
            style={{"--directory-duration": `${matches.length * 7}s`}}
          >
            {(query || !matches.length ? [0] : [0, 1]).map(copy => (
              <ul
                className="directory-list"
                key={copy}
                aria-hidden={copy > 0 ? "true" : undefined}
              >
                {matches.map(
                  ({
                    repository,
                    hideSource,
                    title,
                    summary,
                    language,
                    demo,
                    fork,
                    image,
                    imageKind
                  }) => (
                    <li key={repository}>
                      <a
                        className="directory-preview-link"
                        tabIndex={copy > 0 ? -1 : undefined}
                        href={
                          demo ||
                          (!hideSource
                            ? `${profile.github}/${repository}`
                            : undefined)
                        }
                        aria-label={`Preview ${title}`}
                      >
                        <ProjectPreview
                          image={image}
                          title={title}
                          kind={imageKind}
                        />
                      </a>
                      <div className="directory-card-body">
                        <div className="directory-title">
                          <h3>
                            {hideSource ? (
                              title
                            ) : (
                              <a
                                href={`${profile.github}/${repository}`}
                                tabIndex={copy > 0 ? -1 : undefined}
                              >
                                {title}
                              </a>
                            )}
                          </h3>
                          {language && <span>{language}</span>}
                          {fork && <span>Fork</span>}
                        </div>
                        <p>{summary}</p>
                        <div className="directory-links">
                          {!hideSource && (
                            <a
                              href={`${profile.github}/${repository}`}
                              tabIndex={copy > 0 ? -1 : undefined}
                              aria-label={`View ${repository} on GitHub`}
                            >
                              GitHub
                            </a>
                          )}
                          {demo && (
                            <a
                              href={demo}
                              tabIndex={copy > 0 ? -1 : undefined}
                              aria-label={`Open demo for ${title}`}
                            >
                              Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                )}
              </ul>
            ))}
          </div>
        </div>
      </div>
      {matches.length === 0 && (
        <div className="directory-empty">
          <p>No projects match “{search}”.</p>
          <button type="button" onClick={() => setSearch("")}>
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
