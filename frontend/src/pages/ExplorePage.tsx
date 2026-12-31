import { Link } from "react-router";
import styles from "./ExplorePage.module.css";

const previewImage = new URL("/assets/bg.png", import.meta.url).href;

export default function ExplorePage() {
  return (
    <section className={styles.page}>
      <h1>Explore</h1>
      <Link to="/play" className={styles.card}>
        <img
          className={styles.image}
          src={previewImage}
          alt="Arcade Demo preview"
          width={1024}
          height={768}
        />
        <div className={styles.cardBody}>
          <h2>Arcade Demo</h2>
          <p className={styles.description}>
            A browser-based Phaser arcade demo. Open it to start playing.
          </p>
        </div>
      </Link>
    </section>
  );
}
