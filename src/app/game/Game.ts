declare var Phaser: any;

var game: any;

var player: any;
var walls: any;

var moveLeft = false;
var moveRight = false;

var TILE = 64;

var map = [
"000000000000000000000000000000",
"000000000000000000000000000000",
"000000000000000000000000000000",
"000000000000000000000000000000",
"000000111111000000000000000000",
"000000000000000000000000000000",
"000000000000000000111110000000",
"000000000000000000000000000000",
"000011111000000000000000000000",
"000000000000000000000000000000",
"000000000000111111111100000000",
"000000000000000000000000000000",
"111111111111111111111111111111"
];

var loadingScreen: any;

export class MyGame {

    constructor(containerId: string) {

        game = new Phaser.Game(
            window.innerWidth,
            window.innerHeight,
            Phaser.AUTO,
            containerId,
            {
                preload: preload,
                create: create,
                update: update
            }
        );

    }

}

function preload() {}

function create() {

    game.stage.backgroundColor = "#000000";

    createLoadingScreen();

    setTimeout(() => {

        if (loadingScreen) {
            loadingScreen.destroy();
        }

        game.physics.startSystem(Phaser.Physics.ARCADE);

        walls = game.add.group();
        walls.enableBody = true;

        createMap();
        createPlayer();
        createButtons();

    }, 6000);

}

function createLoadingScreen() {

    loadingScreen = game.add.graphics(0, 0);

    loadingScreen.beginFill(0x000000);
    loadingScreen.drawRect(0, 0, game.width, game.height);
    loadingScreen.endFill();

    var style = {
        font: "20px Arial",
        fill: "#ffffff"
    };

    var text = game.add.text(
        game.world.centerX,
        game.world.centerY,
        "Carregando...",
        style
    );

    text.anchor.set(0.5);
}

function createMap() {

    for (var y = 0; y < map.length; y++) {

        for (var x = 0; x < map[y].length; x++) {

            if (map[y][x] == "1") {

                var block = game.add.graphics(
                    x * TILE,
                    y * TILE
                );

                block.beginFill(0x777777);
                block.drawRect(0, 0, TILE, TILE);
                block.endFill();

                game.physics.arcade.enable(block);

                block.body.allowGravity = false;
                block.body.immovable = true;

                walls.add(block);
            }
        }
    }
}

function createPlayer() {

    player = game.add.graphics(100, 100);

    player.beginFill(0x00ff00);
    player.drawRect(0, 0, 50, 50);
    player.endFill();

    game.physics.arcade.enable(player);

    player.body.gravity.y = 1200;
    player.body.collideWorldBounds = true;

    game.world.setBounds(
        0,
        0,
        map[0].length * TILE,
        map.length * TILE
    );

    game.camera.follow(player, Phaser.Camera.FOLLOW_PLATFORMER);
}

function createButtons() {

    var left = document.createElement("button");
    left.innerHTML = "◀";

    left.style.position = "fixed";
    left.style.left = "20px";
    left.style.bottom = "20px";
    left.style.width = "80px";
    left.style.height = "80px";
    left.style.zIndex = "99999";

    left.ontouchstart = function () {
        moveLeft = true;
    };

    left.ontouchend = function () {
        moveLeft = false;
    };

    document.body.appendChild(left);

    var right = document.createElement("button");
    right.innerHTML = "▶";

    right.style.position = "fixed";
    right.style.left = "120px";
    right.style.bottom = "20px";
    right.style.width = "80px";
    right.style.height = "80px";
    right.style.zIndex = "99999";

    right.ontouchstart = function () {
        moveRight = true;
    };

    right.ontouchend = function () {
        moveRight = false;
    };

    document.body.appendChild(right);

    var jump = document.createElement("button");
    jump.innerHTML = "▲";

    jump.style.position = "fixed";
    jump.style.right = "20px";
    jump.style.bottom = "20px";
    jump.style.width = "80px";
    jump.style.height = "80px";
    jump.style.zIndex = "99999";

    jump.ontouchstart = function () {

        if (player.body.touching.down || player.body.blocked.down) {
            player.body.velocity.y = -650;
        }

    };

    document.body.appendChild(jump);
}

function update() {

    game.physics.arcade.collide(player, walls);

    player.body.velocity.x = 0;

    if (moveLeft) {
        player.body.velocity.x = -250;
    }

    if (moveRight) {
        player.body.velocity.x = 250;
    }
}