import { Link } from "react-router";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <p className={styles.kicker}>Player one ready</p>
      <h1>Home</h1>
      <p className={styles.description}>
        Web Arcade Platform is a browser-based, single-player arcade platform.
        New games to explore will be added later.
      </p>
      <div className={styles.actions}>
        <Link to="/login" className={`${styles.action} ${styles.primary}`}>
          Login
        </Link>
        <Link to="/register" className={`${styles.action} ${styles.secondary}`}>
          Register
        </Link>
        <Link to="/explore" className={`${styles.action} ${styles.secondary}`}>
          Explore
        </Link>
      </div>
    </section>
  );
}
