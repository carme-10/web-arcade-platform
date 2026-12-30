import { Link } from "react-router";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <p className={styles.code}>Error 404</p>
      <h1>Page not found</h1>
      <p className={styles.description}>
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className={styles.action}>
        Back to Home
      </Link>
    </section>
  );
}
