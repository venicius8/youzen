import Link from "next/link";
import { usePathname } from "next/navigation";

// Navigation item props interface
type NavItemProps = { label: string; href: string };

// Individual navigation link with active state styling
const NavLink = ({ label, href }: NavItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <li
      className={`bg-white text-xl p-2 rounded-xl border-white border hover:border-black duration-300 ${
        isActive ? "border-black ring-2 ring-blue-500" : ""
      }`}
    >
      <Link href={href} aria-current={isActive ? "page" : undefined}>
        {label}
      </Link>
    </li>
  );
};

// Desktop navigation bar (hidden on mobile)
export default function DesktopNav() {
  return (
    <ul className="hidden gap-8 text-black md:flex">
      <NavLink label="Explorar" href="/explore" />
      <NavLink label="Perfil" href="/profile" />
      <NavLink label="Sobre" href="/about" />
    </ul>
  );
}
