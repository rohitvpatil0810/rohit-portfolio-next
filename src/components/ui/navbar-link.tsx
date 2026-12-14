import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavbarLinkProps {
  href: string;
  label: string;
  activeSection: string;
}

const NavbarLink: React.FC<NavbarLinkProps> = ({
  href,
  label,
  activeSection,
}) => {
  const isActive = activeSection === href;
  const className = cn("my-auto mx-3 text-white hover:bounce-up", {
    "font-semibold": isActive,
    "font-light": !isActive,
  });

  // Route links (starting with "/") navigate to a real page; everything
  // else is an in-page section anchor on the home page.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <a href={`/#${href}`} className={className}>
      {label}
    </a>
  );
};

export default NavbarLink;
