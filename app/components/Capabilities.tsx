import Image from "next/image";
import { siteContent } from "@/src/content/site";

export function Capabilities() {
  const { capabilities } = siteContent;

  return (
    <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="capabilities-title">{capabilities.heading}</h2>
          <p>{capabilities.introduction}</p>
        </div>
        <div className="capability-grid">
          {capabilities.groups.map((group, index) => (
            <article className="capability-group" key={group.title} aria-labelledby={`capability-${index}`}>
              <span className="capability-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={`capability-${index}`}>{group.title}</h3>
              <p>{group.description}</p>
            </article>
          ))}
        </div>
        <div className="tools-row" aria-labelledby="tools-title">
          <div className="tools-copy">
            <h3 id="tools-title">Tools and platforms</h3>
            <p>{capabilities.toolsIntroduction}</p>
          </div>
          <ul className="tool-grid">
            {capabilities.tools.map((tool) => (
              <li
                className={`tool-item${tool.footprint === "compact" ? "" : ` tool-item--${tool.footprint}`}${tool.mobileFull ? " tool-item--mobile-full" : ""}${tool.showLabel ? " tool-item--labelled" : ""}${tool.blend ? " tool-item--blend" : ""}`}
                key={tool.name}
              >
                <span className="tool-brand">
                  <Image
                    className="tool-brand__image"
                    src={tool.logo}
                    alt={tool.showLabel ? "" : `${tool.name} logo`}
                    width={tool.width}
                    height={tool.height}
                    unoptimized
                  />
                  {tool.showLabel ? <span className="tool-brand__name">{tool.name}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
