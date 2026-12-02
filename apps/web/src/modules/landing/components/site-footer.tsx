import type { Dictionary } from "../content/types";

interface SiteFooterProps {
  copy: Dictionary["footer"];
  brand: string;
}

export function SiteFooter({ copy, brand }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          &copy; {new Date().getFullYear()} {brand}. {copy.rights}
        </p>
      </div>
    </footer>
  );
}
