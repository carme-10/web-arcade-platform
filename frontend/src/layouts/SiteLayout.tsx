import { Outlet } from "react-router";
import NavBar from "../components/NavBar";
import styles from "./SiteLayout.module.css";

export default function SiteLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <NavBar />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
