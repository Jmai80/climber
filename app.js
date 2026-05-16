const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#87cefa",
    physics: {
        default: "arcade",
        arcade: {
            debug: true
        }
    },
    scene: { preload, create, update }
};

// Globala variabler
let player;
let cursors;
let timeText;
let platforms = [];
let isDay = true;

function preload() {
    this.load.image("player", "player.png");
}

function create() {
    // Gravitation
    this.physics.world.gravity.y = 500;

    // Spelare
    player = this.physics.add.image(400, 300, "player").setScale(0.8);
    player.setCollideWorldBounds(true);
    player.body.setSize(player.width * 0.85, player.height * 0.85);
    player.body.setOffset(player.width * 0.1, player.height * 0.1);

    // Plattformshanterare
    const makePlatform = (x, y, width, height) => {
        const p = this.add.rectangle(x, y, width, height, 0x00aa00);
        this.physics.add.existing(p, true);
        platforms.push(p);
        return p;
    };

    // Skapa plattformar
    makePlatform(400, 580, 800, 50);  // Mark
    makePlatform(200, 250, 200, 20);  // Flytande plattformar
    makePlatform(600, 350, 200, 20);
    makePlatform(450, 450, 200, 20);
    
    // Kollisioner
    platforms.forEach(p => this.physics.add.collider(player, p));

    // Input (Endast piltangenter sparade)
    cursors = this.input.keyboard.createCursorKeys();

    // UI Text för dag/natt
    timeText = this.add.text(10, 10, "Dagtid", {font: "16px monospace", fill: "#000"});

    // Timer som körs var 5:e sekund (5000 millisekunder) för att växla dygn
    this.time.addEvent({
        delay: 5000,
        callback: () => {
            isDay = !isDay;
            if (isDay) {
                this.cameras.main.setBackgroundColor("#87cefa"); // Ljusblå himmel
                timeText.setText("Dag").setFill("#000000");   // Svart text för ljus bakgrund
            } else {
                this.cameras.main.setBackgroundColor("#0b1d3a"); // Mörkblå natthimmel
                timeText.setText("Natt").setFill("#ffffff");   // Vit text för mörk bakgrund
            }
        },
        loop: true
    });
}

function update() {
    const speed = 160;

    // Horisontell rörelse
    if (cursors.left.isDown) {
        player.setVelocityX(-speed);
    } else if (cursors.right.isDown) {
        player.setVelocityX(speed);
    } else {
        player.setVelocityX(0);
    }

    // Hoppa
    if (cursors.up.isDown && player.body.blocked.down) {
        player.setVelocityY(-400);
    }
}

const game = new Phaser.Game(config);
