import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import useScrollDirection from "../../hooks/useScrollDirection";
import MegaMenu from "./MegaMenu";
import { useWaitlistModal } from "../../context/WaitlistModalContext";
import ridelyLogo from "../../assets/brand";

/**
 * The header has exactly two states, never a third:
 *  · over the hero — fully transparent, white chrome, so the frozen hero is
 *    not decorated or boxed in;
 *  · everywhere else — a solid paper bar with one hairline, black chrome.
 * It slides away on scroll-down and returns on scroll-up.
 */
const Navbar = () => {
  const showNavbar = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const { open } = useWaitlistModal();
  const { pathname } = useLocation();

  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      // The app wrapper adds pt-20 of paper background above the hero, so at
      // scroll 0 the transparent header would sit on white padding with white
      // text. Dark chrome only while the header actually overlaps the hero.
      const hero = document.getElementById("Home");
      if (!hero) {
        setOverHero(false);
        return;
      }
      const r = hero.getBoundingClientRect();
      setOverHero(r.top <= 0 && r.bottom > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  // Dark chrome only while the transparent header sits on the homepage hero.
  const darkChrome = onHome && overHero && !menuOpen;
  const solid = !darkChrome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transform transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showNavbar || menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          background: solid ? "rgba(250, 250, 249, 0.86)" : "transparent",
          backdropFilter: solid ? "saturate(180%) blur(14px)" : "none",
          WebkitBackdropFilter: solid ? "saturate(180%) blur(14px)" : "none",
          borderBottom: solid
            ? "1px solid var(--line)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-4 py-3 sm:py-4 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center"
            aria-label="Ridely home"
          >
            <img
              src={ridelyLogo}
              alt="Ridely"
              className={`h-7 w-auto transition-[filter] duration-500 sm:h-8 lg:h-9 ${
                darkChrome ? "brightness-0 invert" : "brightness-0"
              }`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            <button
              type="button"
              onClick={toggleMenu}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                darkChrome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-ink-2 hover:bg-paper-3 hover:text-ink"
              }`}
              aria-expanded={menuOpen}
              aria-label="Open menu"
            >
              <HiOutlineMenu className="h-4.5 w-4.5" />
              Menu
            </button>

            <Link
              to="/pricing"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                darkChrome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-ink-2 hover:bg-paper-3 hover:text-ink"
              }`}
            >
              Pricing
            </Link>

            <Link
              to="/contact"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                darkChrome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-ink-2 hover:bg-paper-3 hover:text-ink"
              }`}
            >
              Support
            </Link>

            <button
              type="button"
              onClick={() => open("customer")}
              className="rd-btn rd-btn--primary rd-btn--sm ml-3"
            >
              Join waitlist
            </button>
          </nav>

          {/* Mobile: CTA + menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => open("customer")}
              className="rd-btn rd-btn--primary rd-btn--sm"
            >
              Join waitlist
            </button>
            <button
              onClick={toggleMenu}
              className={`rounded-full p-2 transition-colors ${
                darkChrome
                  ? "text-white hover:bg-white/10"
                  : "text-ink hover:bg-paper-3"
              }`}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiOutlineMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MegaMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
};

export default Navbar;
