/* =========================================
   NEON SPACE SHOOTER
   1 PLAYER / 2 PLAYERS
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="space-game">

      <div class="space-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="spaceScore1">0</strong>
        </div>

        <div>
          <small>WAVE</small>
          <strong id="spaceWave">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "LIVES"}
          </small>
          <strong id="spaceScore2">
            ${mode === 2 ? "0" : "❤️❤️❤️"}
          </strong>
        </div>

      </div>


      <div
        id="spaceBoard"
        class="space-board"
      >

        <div class="space-stars"></div>

        <div
          id="spaceBullets"
          class="space-bullets"
        ></div>

        <div
          id="spaceEnemies"
          class="space-enemies"
        ></div>

        <div
          id="spacePlayer1"
          class="space-player space-player-one"
        >
          <span class="ship-core"></span>
        </div>

        <div
          id="spacePlayer2"
          class="space-player space-player-two"
        >
          <span class="ship-core"></span>
        </div>

      </div>


      <div
        id="spaceMessage"
        class="space-message"
      >
        WASD / ARROWS + SPACE TO SHOOT
      </div>


      <div class="space-help">

        P1:
        <span>W A S D + SPACE</span>

        ${
          mode === 2
            ? `
              <b>•</b>
              P2:
              <span>ARROWS + ENTER</span>
            `
            : ""
        }

      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .space-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 40%,
          #111c32,
          #030407 72%
        );
    }


    .space-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 50;

      display: flex;

      gap: 30px;

      padding: 9px 18px;

      background:
        rgba(3,4,7,.92);

      border:
        1px solid #28364a;

      border-radius: 8px;

      text-align: center;
    }


    .space-hud div {
      min-width: 70px;
    }


    .space-hud small {
      display: block;

      color: #55677e;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .space-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .space-board {
      position: absolute;

      inset: 0;

      overflow: hidden;
    }


    .space-stars {
      position: absolute;

      inset: -100px;

      background:
        radial-gradient(
          circle,
          rgba(255,255,255,.9)
          1px,
          transparent 1.5px
        );

      background-size:
        55px 55px;

      animation:
        starMove 3s
        linear infinite;

      opacity: .45;
    }


    @keyframes starMove {

      from {
        transform:
          translateY(-50px);
      }

      to {
        transform:
          translateY(50px);
      }

    }


    .space-player {
      width: 34px;
      height: 42px;

      position: absolute;

      bottom: 70px;

      z-index: 25;

      clip-path:
        polygon(
          50% 0,
          100% 100%,
          50% 78%,
          0 100%
        );

      background:
        linear-gradient(
          90deg,
          #007986,
          #00efff,
          #007986
        );

      box-shadow:
        0 0 18px
        rgba(0,239,255,.5);
    }


    .space-player-two {
      display: none;

      background:
        linear-gradient(
          90deg,
          #8e0848,
          #ff147d,
          #8e0848
        );

      box-shadow:
        0 0 18px
        rgba(255,20,125,.5);
    }


    .ship-core {
      width: 8px;
      height: 13px;

      position: absolute;

      left: 13px;
      top: 10px;

      border-radius: 5px;

      background: white;

      box-shadow:
        0 0 10px white;
    }


    .space-bullet {
      width: 4px;
      height: 16px;

      position: absolute;

      border-radius: 4px;

      background:
        #00efff;

      box-shadow:
        0 0 10px
        #00efff;

      z-index: 20;
    }


    .space-bullet.two {
      background:
        #ff147d;

      box-shadow:
        0 0 10px
        #ff147d;
    }


    .space-enemy {
      width: 34px;
      height: 30px;

      position: absolute;

      border-radius:
        50% 50% 45% 45%;

      background:
        linear-gradient(
          180deg,
          #ff147d,
          #730b3e
        );

      border:
        1px solid
        rgba(255,255,255,.25);

      box-shadow:
        0 0 15px
        rgba(255,20,125,.35);

      z-index: 15;
    }


    .space-enemy::before {
      content: "";

      position: absolute;

      width: 8px;
      height: 8px;

      left: 7px;
      top: 8px;

      border-radius: 50%;

      background:
        #ffe600;

      box-shadow:
        12px 0 #ffe600;
    }


    .space-enemy::after {
      content: "";

      position: absolute;

      left: 6px;
      right: 6px;

      bottom: -6px;

      height: 5px;

      border-radius: 50%;

      background:
        #ff7b00;

      box-shadow:
        0 0 8px #ff7b00;
    }


    .space-explosion {
      width: 25px;
      height: 25px;

      position: absolute;

      border-radius: 50%;

      background:
        #ffe600;

      box-shadow:
        0 0 20px
        #ff7b00;

      pointer-events: none;

      z-index: 30;

      animation:
        spaceExplode .35s
        ease-out forwards;
    }


    @keyframes spaceExplode {

      from {
        transform: scale(.4);
        opacity: 1;
      }

      to {
        transform: scale(2.8);
        opacity: 0;
      }

    }


    .space-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #526174;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .space-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #404b5a;

      font-size: 8px;

      letter-spacing: 1.4px;

      white-space: nowrap;
    }


    .space-help span {
      color: #8a96a5;
    }


    .space-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .space-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .space-hud div {
        min-width: 55px;
      }


      .space-hud strong {
        font-size: 14px;
      }


      .space-message {
        bottom: 85px;
      }


      .space-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#spaceBoard"
    );

  const player1 =
    container.querySelector(
      "#spacePlayer1"
    );

  const player2 =
    container.querySelector(
      "#spacePlayer2"
    );

  const bulletsContainer =
    container.querySelector(
      "#spaceBullets"
    );

  const enemiesContainer =
    container.querySelector(
      "#spaceEnemies"
    );

  const score1Text =
    container.querySelector(
      "#spaceScore1"
    );

  const score2Text =
    container.querySelector(
      "#spaceScore2"
    );

  const waveText =
    container.querySelector(
      "#spaceWave"
    );

  const message =
    container.querySelector(
      "#spaceMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();

  let spawnTimer = 0;

  let score1 = 0;

  let score2 = 0;

  let lives = 3;

  let wave = 1;

  let keys = {};


  const p1 = {

    x:
      board.clientWidth * .30,

    y:
      board.clientHeight - 110,

    speed: 5,

    alive: true

  };


  const p2 = {

    x:
      board.clientWidth * .65,

    y:
      board.clientHeight - 110,

    speed: 5,

    alive: true

  };


  let bullets = [];

  let enemies = [];


  /* =====================================
     INIT
  ===================================== */

  if (
    mode === 2
  ) {

    player2.style.display =
      "block";

  }


  /* =====================================
     UPDATE SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : "❤️".repeat(
            Math.max(
              0,
              lives
            )
          );

    waveText.textContent =
      wave;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     PLAYER MOVE
  ===================================== */

  function updatePlayer(
    player,
    element,
    controls,
    delta
  ) {

    if (
      !player.alive
    ) {

      return;

    }


    if (
      keys[controls.left]
    ) {

      player.x -=
        player.speed *
        delta;

    }


    if (
      keys[controls.right]
    ) {

      player.x +=
        player.speed *
        delta;

    }


    if (
      keys[controls.up]
    ) {

      player.y -=
        player.speed *
        delta;

    }


    if (
      keys[controls.down]
    ) {

      player.y +=
        player.speed *
        delta;

    }


    player.x =
      Math.max(
        15,
        Math.min(
          board.clientWidth -
          50,
          player.x
        )
      );


    player.y =
      Math.max(
        75,
        Math.min(
          board.clientHeight -
          115,
          player.y
        )
      );


    element.style.left =
      `${player.x}px`;

    element.style.top =
      `${player.y}px`;

  }


  /* =====================================
     SHOOT
  ===================================== */

  function shoot(
    player,
    playerNumber
  ) {

    if (
      !running ||
      getPaused() ||
      !player.alive
    ) {

      return;

    }


    const bullet =
      document.createElement(
        "div"
      );

    bullet.className =
      "space-bullet";


    if (
      playerNumber === 2
    ) {

      bullet.classList.add(
        "two"
      );

    }


    const x =
      player.x + 15;

    const y =
      player.y - 12;


    bullet.style.left =
      `${x}px`;

    bullet.style.top =
      `${y}px`;


    bulletsContainer.appendChild(
      bullet
    );


    bullets.push({

      element: bullet,

      x,

      y,

      owner:
        playerNumber,

      speed: 9

    });

  }


  /* =====================================
     SPAWN ENEMY
  ===================================== */

  function spawnEnemy() {

    const enemy =
      document.createElement(
        "div"
      );


    enemy.className =
      "space-enemy";


    const x =
      20 +
      Math.random() *
      (
        board.clientWidth -
        60
      );


    const y = -40;


    enemy.style.left =
      `${x}px`;

    enemy.style.top =
      `${y}px`;


    enemiesContainer.appendChild(
      enemy
    );


    enemies.push({

      element: enemy,

      x,

      y,

      speed:
        1.4 +
        wave * .12

    });

  }


  /* =====================================
     BULLET UPDATE
  ===================================== */

  function updateBullets(
    delta
  ) {

    for (
      const bullet of
      bullets
    ) {

      bullet.y -=
        bullet.speed *
        delta;


      bullet.element.style.top =
        `${bullet.y}px`;

    }


    bullets =
      bullets.filter(
        bullet => {

          if (
            bullet.y <
            -30
          ) {

            bullet.element.remove();

            return false;

          }

          return true;

        }
      );

  }


  /* =====================================
     ENEMY UPDATE
  ===================================== */

  function updateEnemies(
    delta
  ) {

    for (
      const enemy of
      enemies
    ) {

      enemy.y +=
        enemy.speed *
        delta;


      enemy.element.style.top =
        `${enemy.y}px`;

    }


    enemies =
      enemies.filter(
        enemy => {

          if (
            enemy.y >
            board.clientHeight
          ) {

            enemy.element.remove();

            return false;

          }

          return true;

        }
      );

  }


  /* =====================================
     BULLET COLLISION
  ===================================== */

  function bulletCollision() {

    for (
      let i =
        bullets.length - 1;

      i >= 0;

      i--
    ) {

      const bullet =
        bullets[i];


      for (
        let j =
          enemies.length - 1;

        j >= 0;

        j--
      ) {

        const enemy =
          enemies[j];


        const hit =
          bullet.x + 4 >
            enemy.x &&

          bullet.x <
            enemy.x + 34 &&

          bullet.y <
            enemy.y + 30 &&

          bullet.y + 16 >
            enemy.y;


        if (
          hit
        ) {

          const points =
            10 +
            wave * 2;


          if (
            bullet.owner ===
            1
          ) {

            score1 +=
              points;

          } else {

            score2 +=
              points;

          }


          createExplosion(
            enemy.x + 17,
            enemy.y + 15
          );


          enemy.element.remove();

          bullet.element.remove();


          enemies.splice(
            j,
            1
          );

          bullets.splice(
            i,
            1
          );


          updateScore();

          break;

        }

      }

    }

  }


  /* =====================================
     PLAYER COLLISION
  ===================================== */

  function playerCollision() {

    const players = [

      {
        state: p1,
        element: player1,
        number: 1
      }

    ];


    if (
      mode === 2
    ) {

      players.push({

        state: p2,
        element: player2,
        number: 2

      });

    }


    for (
      const player of
      players
    ) {

      if (
        !player.state.alive
      ) {

        continue;

      }


      for (
        let i =
          enemies.length - 1;

        i >= 0;

        i--
      ) {

        const enemy =
          enemies[i];


        const hit =

          player.state.x <
            enemy.x + 34 &&

          player.state.x + 34 >
            enemy.x &&

          player.state.y <
            enemy.y + 30 &&

          player.state.y + 42 >
            enemy.y;


        if (
          hit
        ) {

          enemy.element.remove();

          enemies.splice(
            i,
            1
          );


          player.state.alive =
            false;

          player.element.style.opacity =
            "0.25";


          if (
            mode === 1
          ) {

            lives--;

            updateScore();


            if (
              lives <= 0
            ) {

              finish();

            } else {

              setTimeout(
                () => {

                  if (
                    running
                  ) {

                    player.state.alive =
                      true;

                    player.state.x =
                      board.clientWidth *
                      .3;

                    player.state.y =
                      board.clientHeight -
                      110;

                    player.element.style.opacity =
                      "1";

                  }

                },
                700
              );

            }

          }

        }

      }

    }


    if (
      mode === 2 &&
      !p1.alive &&
      !p2.alive
    ) {

      finish();

    }

  }


  /* =====================================
     EXPLOSION
  ===================================== */

  function createExplosion(
    x,
    y
  ) {

    const explosion =
      document.createElement(
        "div"
      );


    explosion.className =
      "space-explosion";


    explosion.style.left =
      `${x}px`;

    explosion.style.top =
      `${y}px`;


    enemiesContainer.appendChild(
      explosion
    );


    setTimeout(
      () => {

        explosion.remove();

      },
      400
    );

  }


  /* =====================================
     WAVE
  ===================================== */

  function checkWave() {

    if (
      score1 +
      score2 >=
      wave * 100
    ) {

      wave++;

      message.textContent =
        `WAVE ${wave}`;

      setTimeout(
        () => {

          if (
            running
          ) {

            message.textContent =
              "DESTROY THE ENEMIES";

          }

        },
        800
      );

    }

  }


  /* =====================================
     FINISH
  ===================================== */

  function finish() {

    if (
      !running
    ) {

      return;

    }


    running = false;


    message.textContent =
      "MISSION FAILED";


    const finalScore =
      mode === 1

        ? score1

        : Math.max(
            score1,
            score2
          );


    setTimeout(
      () => {

        gameOver(
          finalScore
        );

      },
      700
    );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    keys[
      event.key.toLowerCase()
    ] = true;


    if (
      event.code ===
      "Space"
    ) {

      event.preventDefault();

      shoot(
        p1,
        1
      );

    }


    if (
      mode === 2 &&
      event.code ===
      "Enter"
    ) {

      event.preventDefault();

      shoot(
        p2,
        2
      );

    }

  }


  function keyup(
    event
  ) {

    keys[
      event.key.toLowerCase()
    ] = false;

  }


  window.addEventListener(
    "keyup",
    keyup
  );


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    if (
      action ===
      "left"
    ) {

      keys["a"] = true;

    }


    if (
      action ===
      "right"
    ) {

      keys["d"] = true;

    }


    if (
      action ===
      "action"
    ) {

      shoot(
        p1,
        1
      );

    }

  }


  /* =====================================
     GAME LOOP
  ===================================== */

  function loop(
    time
  ) {

    if (
      !running
    ) {

      return;

    }


    const delta =
      Math.min(
        (time - lastTime) /
          16.67,
        2
      );


    lastTime =
      time;


    if (
      getPaused()
    ) {

      animationId =
        requestAnimationFrame(
          loop
        );

      return;

    }


    spawnTimer +=
      delta;


    const spawnRate =
      Math.max(
        25,
        80 -
        wave * 4
      );


    if (
      spawnTimer >
      spawnRate
    ) {

      spawnEnemy();

      spawnTimer = 0;

    }


    updatePlayer(
      p1,
      player1,
      {
        left: "a",
        right: "d",
        up: "w",
        down: "s"
      },
      delta
    );


    if (
      mode === 2
    ) {

      updatePlayer(
        p2,
        player2,
        {
          left: "arrowleft",
          right: "arrowright",
          up: "arrowup",
          down: "arrowdown"
        },
        delta
      );

    }


    updateBullets(
      delta
    );


    updateEnemies(
      delta
    );


    bulletCollision();

    playerCollision();

    checkWave();

    updateScore();


    animationId =
      requestAnimationFrame(
        loop
      );

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    lastTime =
      performance.now();

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;


    if (
      animationId
    ) {

      cancelAnimationFrame(
        animationId
      );

    }


    window.removeEventListener(
      "keyup",
      keyup
    );


    bullets.forEach(
      bullet => {

        bullet.element.remove();

      }
    );


    enemies.forEach(
      enemy => {

        enemy.element.remove();

      }
    );

  }


  /* =====================================
     START
  ===================================== */

  updateScore();


  animationId =
    requestAnimationFrame(
      loop
    );


  return {

    keydown,

    control,

    pause,

    destroy

  };

}