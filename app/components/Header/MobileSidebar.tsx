import Link from "next/link";
import { forwardRef } from "react";
import Overlay from "../UI/Overlay";

// Navigation menu item component
const NavMenu = ({
  label,
  href,
  event,
}: {
  label: string;
  href: string;
  event: () => void;
}) => (
  <Link href={href} onClick={event}>
    <li className="bg-blue-100 w-full py-2 text-3xl border-y border-white text-center hover:bg-blue-200 duration-200 ease-in-out">
      {label}
    </li>
  </Link>
);

// Mobile sidebar with overlay support
const MobileSidebar = forwardRef<
  HTMLElement,
  {
    event: () => void;
    state: boolean;
    sidebarRef?: React.RefObject<HTMLElement>;
  }
>(({ event, state, sidebarRef }, ref) => {
  // Merge external and internal refs
  const combinedRef = sidebarRef || ref;

  return (
    <>
      {/* Sliding sidebar panel */}
      <aside
        ref={combinedRef}
        aria-label="Menu de navegação"
        aria-modal="true"
        className={`w-70 h-screen bg-blue-400 fixed top-0 border-l-2 border-blue-300 z-110 transition-all duration-300 ease-in-out ${
          state ? "right-0" : "-right-70"
        }`}
      >
        {/* Close button */}
        <button
          className="text-6xl cursor-pointer ml-6 text-black"
          onClick={event}
        >
          ×
        </button>
        {/* Navigation links */}
        <ul className="flex flex-col gap-6 mt-4 text-black">
          <NavMenu label="Explorar" href="/explore" event={event} />
          <NavMenu label="Perfil" href="/profile" event={event} />
          <NavMenu label="Sobre" href="/about" event={event} />
        </ul>
      </aside>
      {/* Overlay backdrop */}
      <div className={`${state ? "block" : "hidden"}`}>
        <Overlay onClick={event} zIndex={100} />
      </div>
    </>
  );
});

MobileSidebar.displayName = "MobileSidebar";
export default MobileSidebar;
