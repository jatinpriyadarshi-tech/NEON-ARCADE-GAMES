/* =========================================================
   NEON ARCADE
   ALL GAME FILES ARE IN THE SAME FOLDER
========================================================= */

const games = [

    {
        id: "racing",
        name: "Neon Racing",
        icon: "🏎️",
        description: "Dodge traffic and survive.",
        file: "./racing.js"
    },

    {
        id: "shooter",
        name: "Space Shooter",
        icon: "🚀",
        description: "Destroy incoming enemies.",
        file: "./shooter.js"
    },

    {
        id: "pong",
        name: "Neon Pong",
        icon: "🏓",
        description: "Classic arcade pong.",
        file: "./pong.js"
    },

    {
        id: "snake",
        name: "Neon Snake",
        icon: "🐍",
        description: "Eat, grow and survive.",
        file: "./snake.js"
    },

    {
        id: "space",
        name: "Space Adventure",
        icon: "🌌",
        description: "Explore the neon universe.",
        file: "./space.js"
    },

    {
        id: "simon",
        name: "Simon",
        icon: "🔵",
        description: "Remember the sequence.",
        file: "./simon.js"
    },

    {
        id: "tictactoe",
        name: "Tic Tac Toe",
        icon: "⭕",
        description: "Two-player classic game.",
        file: "./tictactoe.js"
    },

    {
        id: "typing",
        name: "Typing Rush",
        icon: "⌨️",
        description: "Type as fast as possible.",
        file: "./typing.js"
    },

    {
        id: "whack",
        name: "Whack Attack",
        icon: "🔨",
        description: "Hit targets before they disappear.",
        file: "./whack.js"
    },

    {
        id: "word",
        name: "Word Game",
        icon: "🔤",
        description: "Test your vocabulary.",
        file: "./word.js"
    },

    {
        id: "aim",
        name: "Aim Trainer",
        icon: "🎯",
        description: "Test your aim and accuracy.",
        file: "./aim.js"
    },

    {
        id: "archery",
        name: "Neon Archery",
        icon: "🏹",
        description: "Hit the target.",
        file: "./archery.js"
    },

    {
        id: "arena",
        name: "Neon Arena",
        icon: "⚔️",
        description: "Survive the arena.",
        file: "./arena.js"
    },

    {
        id: "breakout",
        name: "Breakout",
        icon: "🎮",
        description: "Break every block.",
        file: "./breakout.js"
    },

    {
        id: "brick",
        name: "Brick Breaker",
        icon: "🧱",
        description: "Destroy all bricks.",
        file: "./brick.js"
    },

    {
        id: "color",
        name: "Color Match",
        icon: "🎨",
        description: "Match the correct colors.",
        file: "./color.js"
    },

    {
        id: "connect4",
        name: "Connect 4",
        icon: "🔴",
        description: "Connect four to win.",
        file: "./connect4.js"
    },

    {
        id: "dodge",
        name: "Dodge Zone",
        icon: "💥",
        description: "Avoid incoming obstacles.",
        file: "./dodge.js"
    },

    {
        id: "flappy",
        name: "Flappy Neon",
        icon: "🐦",
        description: "Fly through obstacles.",
        file: "./flappy.js"
    },

    {
        id: "math",
        name: "Math Rush",
        icon: "➗",
        description: "Solve calculations quickly.",
        file: "./math.js"
    },

    {
        id: "memory",
        name: "Memory Match",
        icon: "🧠",
        description: "Test your memory.",
        file: "./memory.js"
    },

    {
        id: "minesweeper",
        name: "Minesweeper",
        icon: "💣",
        description: "Find the safe tiles.",
        file: "./minesweeper.js"
    },

    {
        id: "number",
        name: "Number Guess",
        icon: "🔢",
        description: "Guess the hidden number.",
        file: "./number.js"
    },

    {
        id: "reaction",
        name: "Reaction Test",
        icon: "⚡",
        description: "Test your reaction speed.",
        file: "./reaction.js"
    },

    {
        id: "reflex",
        name: "Reflex",
        icon: "🖱️",
        description: "React as quickly as possible.",
        file: "./reflex.js"
    },

    {
        id: "runner",
        name: "Neon Runner",
        icon: "🏃",
        description: "Run as far as you can.",
        file: "./runner.js"
    }

];


/* =========================================================
   VARIABLES
========================================================= */

let currentGame = null;
let currentGameData = null;
let playerMode = 1;
let paused = false;


/* =========================================================
   ELEMENTS
========================================================= */

const gameGrid =
    document.getElementById("gameGrid");

const gameScreen =
    document.getElementById("gameScreen");

const gameContainer =
    document.getElementById("gameContainer");

const gameTitle =
    document.getElementById("gameTitle");

const scoreDisplay =
    document.getElementById("scoreDisplay");

const gameCount =
    document.getElementById("gameCount");

const backButton =
    document.getElementById("backButton");

const pauseButton =
    document.getElementById("pauseButton");

const restartButton =
    document.getElementById("restartButton");

const player1Button =
    document.getElementById("player1Button");

const player2Button =
    document.getElementById("player2Button");


/* =========================================================
   RENDER GAMES
========================================================= */

function renderGames() {

    if (!gameGrid) return;

    gameGrid.innerHTML = "";

    if (gameCount) {
        gameCount.textContent = games.length;
    }

    games.forEach((game, index) => {

        const card =
            document.createElement("button");

        card.type = "button";
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-number">
                ${String(index + 1).padStart(2, "0")}
            </div>

            <div class="game-icon">
                ${game.icon}
            </div>

            <h3>
                ${game.name}
            </h3>

            <p>
                ${game.description}
            </p>

            <span class="play-label">
                PLAY →
            </span>
        `;

        card.addEventListener(
            "click",
            () => openGame(game)
        );

        gameGrid.appendChild(card);
    });
}


/* =========================================================
   OPEN GAME
========================================================= */

async function openGame(game) {

    currentGameData = game;
    paused = false;

    if (currentGame) {

        try {

            if (
                typeof currentGame.destroy ===
                "function"
            ) {
                currentGame.destroy();
            }

        } catch (error) {

            console.warn(error);

        }

        currentGame = null;
    }


    if (gameGrid) {
        gameGrid.style.display = "none";
    }

    if (gameScreen) {
        gameScreen.style.display = "block";
    }

    if (gameTitle) {
        gameTitle.textContent = game.name;
    }

    if (scoreDisplay) {
        scoreDisplay.textContent = "0";
    }

    if (gameContainer) {

        gameContainer.innerHTML = `
            <div class="loading-game">
                <div class="loading-spinner"></div>
                <p>LOADING ${game.name.toUpperCase()}...</p>
            </div>
        `;
    }


    try {

        console.log(
            "Loading game:",
            game.file
        );


        const module =
            await import(game.file);


        const createGame =
            module.createGame ||
            module.default;


        if (
            typeof createGame !==
            "function"
        ) {

            throw new Error(
                `${game.file} must export createGame()`
            );

        }


        currentGame =
            createGame({

                container:
                    gameContainer,

                mode:
                    playerMode,

                setScore:
                    updateScore,

                gameOver:
                    showGameOver,

                getPaused:
                    () => paused

            });


    } catch (error) {

        console.error(
            "GAME LOAD ERROR:",
            error
        );


        if (gameContainer) {

            gameContainer.innerHTML = `
                <div class="game-error">

                    <div class="error-icon">
                        ⚠️
                    </div>

                    <h2>
                        GAME ERROR
                    </h2>

                    <p>
                        ${error.message}
                    </p>

                    <button
                        type="button"
                        onclick="backToGames()"
                    >
                        BACK TO GAMES
                    </button>

                </div>
            `;

        }
    }
}


/* =========================================================
   SCORE
========================================================= */

function updateScore(
    score1 = 0,
    score2 = 0
) {

    if (!scoreDisplay) return;

    if (playerMode === 2) {

        scoreDisplay.textContent =
            `${score1} : ${score2}`;

    } else {

        scoreDisplay.textContent =
            score1;

    }
}


/* =========================================================
   GAME OVER
========================================================= */

function showGameOver(score = 0) {

    if (!gameContainer) return;

    const overlay =
        document.createElement("div");

    overlay.className =
        "game-over-overlay";

    overlay.innerHTML = `
        <div class="game-over-box">

            <div class="game-over-icon">
                🏆
            </div>

            <div class="game-over-small">
                GAME COMPLETE
            </div>

            <h2>
                FINAL SCORE
            </h2>

            <strong>
                ${score}
            </strong>

            <div class="game-over-actions">

                <button
                    type="button"
                    id="playAgainButton"
                >
                    PLAY AGAIN
                </button>

                <button
                    type="button"
                    id="allGamesButton"
                >
                    ALL GAMES
                </button>

            </div>

        </div>
    `;

    gameContainer.appendChild(overlay);


    document
        .getElementById("playAgainButton")
        ?.addEventListener(
            "click",
            () => {

                if (currentGameData) {
                    openGame(currentGameData);
                }

            }
        );


    document
        .getElementById("allGamesButton")
        ?.addEventListener(
            "click",
            backToGames
        );
}


/* =========================================================
   PAUSE
========================================================= */

function togglePause() {

    if (!currentGame) return;

    paused = !paused;


    if (pauseButton) {

        pauseButton.textContent =
            paused
                ? "▶ RESUME"
                : "Ⅱ PAUSE";

    }


    if (
        typeof currentGame.pause ===
        "function"
    ) {

        currentGame.pause();

    }
}


/* =========================================================
   RESTART
========================================================= */

function restartGame() {

    if (currentGameData) {
        openGame(currentGameData);
    }
}


/* =========================================================
   BACK
========================================================= */

function backToGames() {

    paused = false;


    if (currentGame) {

        try {

            if (
                typeof currentGame.destroy ===
                "function"
            ) {
                currentGame.destroy();
            }

        } catch (error) {

            console.warn(error);

        }

        currentGame = null;
    }


    currentGameData = null;


    if (gameContainer) {
        gameContainer.innerHTML = "";
    }


    if (gameScreen) {
        gameScreen.style.display = "none";
    }


    if (gameGrid) {
        gameGrid.style.display = "grid";
    }


    if (scoreDisplay) {
        scoreDisplay.textContent = "0";
    }


    if (pauseButton) {
        pauseButton.textContent = "Ⅱ PAUSE";
    }
}


/* =========================================================
   PLAYER MODE
========================================================= */

function setPlayerMode(mode) {

    playerMode =
        Number(mode) === 2
            ? 2
            : 1;


    if (player1Button) {

        player1Button.classList.toggle(
            "active",
            playerMode === 1
        );

    }


    if (player2Button) {

        player2Button.classList.toggle(
            "active",
            playerMode === 2
        );

    }


    if (currentGameData) {
        openGame(currentGameData);
    }
}


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (!currentGame) return;


        if (event.key === "Escape") {

            backToGames();

            return;
        }


        if (
            event.key.toLowerCase() === "p"
        ) {

            togglePause();

            return;
        }


        if (
            event.key.toLowerCase() === "r"
        ) {

            restartGame();

            return;
        }


        if (
            typeof currentGame.keydown ===
            "function"
        ) {

            currentGame.keydown(event);

        }

    }
);


/* =========================================================
   BUTTONS
========================================================= */

if (backButton) {

    backButton.addEventListener(
        "click",
        backToGames
    );

}


if (pauseButton) {

    pauseButton.addEventListener(
        "click",
        togglePause
    );

}


if (restartButton) {

    restartButton.addEventListener(
        "click",
        restartGame
    );

}


if (player1Button) {

    player1Button.addEventListener(
        "click",
        () => setPlayerMode(1)
    );

}


if (player2Button) {

    player2Button.addEventListener(
        "click",
        () => setPlayerMode(2)
    );

}


/* =========================================================
   GLOBAL
========================================================= */

window.openGame =
    openGame;

window.backToGames =
    backToGames;

window.restartGame =
    restartGame;

window.togglePause =
    togglePause;

window.setPlayerMode =
    setPlayerMode;


/* =========================================================
   START
========================================================= */

renderGames();