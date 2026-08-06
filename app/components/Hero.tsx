import Image from "next/image";

import { siteContent } from "@/src/content/site";

export function Hero() {
  const { hero, proof } = siteContent;

  return (
    <section className="shell" id="about" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero-introduction">{hero.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </a>
            <a className="button button-secondary" href={hero.secondaryAction.href}>
              {hero.secondaryAction.label}
            </a>
          </div>
        </div>
        <figure className="hero-portrait">
          <Image
            className="hero-portrait__image"
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            sizes="(max-width: 720px) 88vw, (max-width: 1050px) 32vw, 368px"
            quality={90}
            fetchPriority="high"
          />
        </figure>
      </div>
      <dl className="proof-list" aria-label="Selected experience evidence">
        {proof.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
