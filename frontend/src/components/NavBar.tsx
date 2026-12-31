import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import styles from "./NavBar.module.css";

function navLinkClassName({ isActive }: { isActive: boolean }): string {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function NavBar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const renderNavItems = () => (
    <>
      <NavLink to="/" end className={navLinkClassName} onClick={closeMenu}>
        Home
      </NavLink>
      <NavLink to="/explore" className={navLinkClassName} onClick={closeMenu}>
        Explore
      </NavLink>
      <NavLink to="/login" className={navLinkClassName} onClick={closeMenu}>
        Login
      </NavLink>
      <NavLink to="/register" className={navLinkClassName} onClick={closeMenu}>
        Register
      </NavLink>
    </>
  );

  return (
    <div className={styles.inner}>
      <Link to="/" className={styles.wordmark} onClick={closeMenu}>
        Web Arcade Platform
      </Link>
      <nav className={styles.desktopNav} aria-label="Primary navigation">
        {renderNavItems()}
      </nav>
      <button
        type="button"
        className={styles.menuToggle}
        aria-expanded={isOpen}
        aria-controls="site-nav-menu"
        aria-label="Toggle navigation menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true">{isOpen ? "✕" : "☰"}</span>
      </button>
      <nav
        id="site-nav-menu"
        className={styles.mobileMenu}
        aria-label="Main navigation"
        hidden={!isOpen}
      >
        {renderNavItems()}
      </nav>
    </div>
  );
}
