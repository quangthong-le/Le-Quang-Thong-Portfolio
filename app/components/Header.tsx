import { siteContent } from "@/src/content/site";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const { navigation } = siteContent;

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <nav className="primary-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a href={`/${item.href}`} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <MobileNavigation navigation={navigation} />
      </div>
    </header>
  );
}
