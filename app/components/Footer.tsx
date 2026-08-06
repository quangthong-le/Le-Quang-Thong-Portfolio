import { siteContent } from "@/src/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>Copyright {new Date().getFullYear()} {siteContent.person.name}</p>
        <p>{siteContent.person.role}</p>
      </div>
    </footer>
  );
}
