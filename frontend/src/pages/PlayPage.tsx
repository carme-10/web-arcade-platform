import { useRef, useState } from "react";
import { Math as PhaserMath } from "phaser";
import { IRefPhaserGame, PhaserGame } from "../PhaserGame";
import { start } from "../game/main";
import { MainMenu } from "../game/scenes/MainMenu";
import styles from "./PlayPage.module.css";

export default function PlayPage() {
  // The sprite can only be moved in the MainMenu Scene
  const [canMoveSprite, setCanMoveSprite] = useState(true);

  // References to the PhaserGame component (game and scene are exposed)
  const phaserRef = useRef<IRefPhaserGame | null>(null);
  const [spritePosition, setSpritePosition] = useState({ x: 0, y: 0 });

  const changeScene = () => {
    if (phaserRef.current) {
      const scene = phaserRef.current.scene as MainMenu;

      if (scene) {
        scene.changeScene();
      }
    }
  };

  const moveSprite = () => {
    if (phaserRef.current) {
      const scene = phaserRef.current.scene as MainMenu;

      if (scene && scene.scene.key === "MainMenu") {
        // Get the update logo position
        scene.moveLogo(({ x, y }) => {
          setSpritePosition({ x, y });
        });
      }
    }
  };

  const addSprite = () => {
    if (phaserRef.current) {
      const scene = phaserRef.current.scene;

      if (scene) {
        // Add more stars
        const x = PhaserMath.Between(64, scene.scale.width - 64);
        const y = PhaserMath.Between(64, scene.scale.height - 64);

        // `add.sprite` is a Phaser GameObjectFactory method and it returns a Sprite Game Object instance
        const star = scene.add.sprite(x, y, "star");

        // ... which we then act upon. Here we create a Phaser Tween to fade the star sprite in and out.
        // You could, of course, do this from within the Phaser Scene code, but this is just an example
        // showing that Phaser objects and systems can be acted upon from outside of Phaser itself.
        scene.add.tween({
          targets: star,
          duration: 500 + Math.random() * 1000,
          alpha: 0,
          yoyo: true,
          repeat: -1,
        });
      }
    }
  };

  // Event emitted from the PhaserGame component
  const currentScene = (scene: Phaser.Scene) => {
    setCanMoveSprite(scene.scene.key !== "MainMenu");
  };

  return (
    <div className={styles.play}>
      <div className={styles.game}>
        <PhaserGame ref={phaserRef} start={start} currentActiveScene={currentScene} />
      </div>
      <div className={styles.controls}>
        <div className={styles.actions}>
          <button className={styles.button} onClick={changeScene}>
            Change Scene
          </button>
          <button disabled={canMoveSprite} className={styles.button} onClick={moveSprite}>
            Toggle Movement
          </button>
          <button className={styles.button} onClick={addSprite}>
            Add New Sprite
          </button>
        </div>
        <div className={styles.spritePosition}>
          Sprite Position:
          <pre>{`{\n  x: ${spritePosition.x}\n  y: ${spritePosition.y}\n}`}</pre>
        </div>
      </div>
    </div>
  );
}
