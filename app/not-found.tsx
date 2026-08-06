import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found shell">
      <p>Page not found</p>
      <h1>This page is not published.</h1>
      <p>Draft case studies remain private until verified content is ready.</p>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </main>
  );
}
