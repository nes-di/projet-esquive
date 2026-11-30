"use strict";

class MenuScene extends Phaser.Scene {
  constructor() {
    super("menu");
  }

  create() {
    const { width, height } = this.scale;
    this.add.text(width / 2, height / 2 - 40, "ESQUIVE", {
      fontSize: "48px",
      color: "#f97316",
      fontStyle: "bold",
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 25, "Évite les obstacles. Survis le plus longtemps possible.", {
      fontSize: "18px",
      color: "#f9fafb",
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 75, "Espace ou clic pour commencer", {
      fontSize: "16px",
      color: "#9ca3af",
    }).setOrigin(0.5);

    this.input.keyboard.once("keydown-SPACE", () => this.scene.start("partie"));
    this.input.once("pointerdown", () => this.scene.start("partie"));
  }
}

class PartieScene extends Phaser.Scene {
  constructor() {
    super("partie");
  }

  create() {
    const { width, height } = this.scale;
    this.add.text(width / 2, height / 2, "La partie sera construite à l’étape suivante.", {
      fontSize: "22px",
      color: "#f9fafb",
      align: "center",
      wordWrap: { width: width - 80 },
    }).setOrigin(0.5);
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  parent: "game",
  backgroundColor: "#1f2937",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [MenuScene, PartieScene],
};

new Phaser.Game(config);
