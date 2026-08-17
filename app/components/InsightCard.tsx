import Link from "next/link";
import type { PortfolioInsight } from "@/src/content/insights";

type InsightCardProps = {
  insight: PortfolioInsight;
  index: number;
};

function CardContents({ insight, index }: InsightCardProps) {
  return (
    <>
      <div className="insight-card-topline">
        <p className="insight-card-meta">
          {insight.category} · {insight.language}
        </p>
        <span className="insight-card-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3>{insight.title}</h3>
      <p className="insight-card-description">{insight.description}</p>
      <div className="insight-card-footer">
        <span>{insight.readTime}</span>
        <span className="text-link">
          {insight.kind === "external" ? "View live page ↗" : "Read article"}
        </span>
      </div>
    </>
  );
}

export function InsightCard({ insight, index }: InsightCardProps) {
  const className = `insight-card-link insight-card-link--${insight.kind}`;

  return (
    <article className="insight-card">
      {insight.kind === "external" ? (
        <a
          className={className}
          href={insight.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${insight.title} (opens in a new tab)`}
        >
          <CardContents insight={insight} index={index} />
        </a>
      ) : (
        <Link className={className} href={insight.href}>
          <CardContents insight={insight} index={index} />
        </Link>
      )}
    </article>
  );
}
