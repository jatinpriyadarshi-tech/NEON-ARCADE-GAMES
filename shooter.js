/* =========================================
   NEON SPACE SHOOTER
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="shooter-game">

      <div class="shooter-hud">

        <div>
          <small>SCORE</small>
          <strong id="shotScore">0</strong>
        </div>

        <div>
          <small>LIVES</small>
          <strong id="shotLives">❤️❤️❤️</strong>
        </div>

        <div>
          <small>WAVE</small>
          <strong id="shotWave">1</strong>
        </div>

      </div>

      <div
        id="space"
        class="space"
      >

        <div
          id="ship"
          class="ship"
        >
          ▲
        </div>

        <div
          id="bullets"
        ></div>

        <div
          id="enemies"
        ></div>

      </div>

      <div class="shooter-help">
        ← → / A D &nbsp; MOVE
        &nbsp;&nbsp;
        SPACE &nbsp; SHOOT
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .shooter-game {
      width: 100%;
      height: 100%;
      min-height: 570px;
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(
          circle at 50% 30%,
          #101a38,
          #04050b 65%
        );
    }

    .shooter-game::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(
          white 1px,
          transparent 1px
        );
      background-size: 70px 70px;
      opacity: .25;
      animation:
        stars 5s linear infinite;
    }

    @keyframes stars {
      from {
        transform: translateY(0);
      }
      to {
        transform: translateY(70px);
      }
    }

    .shooter-hud {
      position: absolute;
      top: 15px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 20;

      display: flex;
      gap: 35px;

      padding: 10px 18px;

      background:
        rgba(4,5,10,.85);

      border: 1px solid #282936;
      border-radius: 8px;
    }

    .shooter-hud div {
      min-width: 70px;
      text-align: center;
    }

    .shooter-hud small {
      display: block;
      color: #555;
      font-size: 7px;
      letter-spacing: 2px;
    }

    .shooter-hud strong {
      display: block;
      margin-top: 4px;
      color: #00efff;
      font-size: 15px;
    }

    .space {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }

    .ship {
      width: 0;
      height: 0;

      position: absolute;

      bottom: 45px;

      left: 50%;

      transform:
        translateX(-50%);

      color: #00efff;

      font-size: 46px;

      line-height: 1;

      filter:
        drop-shadow(
          0 0 12px
          #00efff
        );

      z-index: 10;
    }

    .bullet {
      width: 4px;
      height: 16px;

      position: absolute;

      background: #ffe600;

      box-shadow:
        0 0 10px #ffe600;

      border-radius: 4px;
    }

    .enemy {
      width: 38px;
      height: 30px;

      position: absolute;

      display: flex;
      align-items: center;
      justify-content: center;

      color: #ff147d;

      font-size: 26px;

      filter:
        drop-shadow(
          0 0 10px
          #ff147d
        );
    }

    .explosion {
      position: absolute;

      width: 35px;
      height: 35px;

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          #fff,
          #ffe600 25%,
          #ff147d 55%,
          transparent 70%
        );

      animation:
        explode .3s ease-out
        forwards;

      pointer-events: none;
    }

    @keyframes explode {

      from {
        transform: scale(.4);
        opacity: 1;
      }

      to {
        transform: scale(2);
        opacity: 0;
      }

    }

    .shooter-help {
      position: absolute;

      bottom: 14px;
      left: 50%;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      z-index: 20;

      white-space: nowrap;
    }

    @media(max-width:600px) {

      .shooter-hud {
        gap: 12px;
        padding: 8px;
      }

      .shooter-hud div {
        min-width: 55px;
      }

      .shooter-help {
        bottom: 65px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const space =
    container.querySelector("#space");

  const ship =
    container.querySelector("#ship");

  const bullets =
    container.querySelector("#bullets");

  const enemies =
    container.querySelector("#enemies");

  const scoreText =
    container.querySelector("#shotScore");

  const livesText =
    container.querySelector("#shotLives");

  const waveText =
    container.querySelector("#shotWave");


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let playerX =
    space.clientWidth / 2;

  let score = 0;

  let lives = 3;

  let wave = 1;

  let lastTime =
    performance.now();

  let spawnTimer = 0;

  let shootTimer = 0;

  let enemySpeed = 1.7;

  let bulletsList = [];

  let enemiesList = [];

  let animationId = null;


  /* =====================================
     PLAYER
  ===================================== */

  function updatePlayer() {

    const width =
      space.clientWidth;

    playerX =
      Math.max(
        25,
        Math.min(
          width - 25,
          playerX
        )
      );

    ship.style.left =
      `${playerX}px`;

  }


  updatePlayer();


  /* =====================================
     MOVE
  ===================================== */

  function moveLeft() {

    if (
      !running ||
      getPaused()
    ) return;

    playerX -= 35;

    updatePlayer();

  }


  function moveRight() {

    if (
      !running ||
      getPaused()
    ) return;

    playerX += 35;

    updatePlayer();

  }


  /* =====================================
     SHOOT
  ===================================== */

  function shoot() {

    if (
      !running ||
      getPaused()
    ) return;

    if (
      shootTimer < 8
    ) return;

    shootTimer = 0;


    const bullet =
      document.createElement("div");

    bullet.className =
      "bullet";


    bullet.style.left =
      `${playerX - 2}px`;

    bullet.style.top =
      `${space.clientHeight - 85}px`;


    bullets.appendChild(
      bullet
    );


    bulletsList.push({

      element: bullet,

      x: playerX,

      y:
        space.clientHeight - 85

    });

  }


  /* =====================================
     ENEMY
  ===================================== */

  function createEnemy() {

    const enemy =
      document.createElement("div");

    enemy.className =
      "enemy";

    enemy.textContent =
      "✦";


    const x =
      25 +
      Math.random() *
      (space.clientWidth - 50);


    const y =
      -40;


    enemy.style.left =
      `${x - 19}px`;

    enemy.style.top =
      `${y}px`;


    enemies.appendChild(
      enemy
    );


    enemiesList.push({

      element: enemy,

      x,

      y

    });

  }


  /* =====================================
     EXPLOSION
  ===================================== */

  function explosion(
    x,
    y
  ) {

    const effect =
      document.createElement("div");

    effect.className =
      "explosion";

    effect.style.left =
      `${x - 17}px`;

    effect.style.top =
      `${y - 17}px`;

    space.appendChild(
      effect
    );


    setTimeout(
      () => effect.remove(),
      350
    );

  }


  /* =====================================
     COLLISION
  ===================================== */

  function hit(
    a,
    b
  ) {

    const ar =
      a.getBoundingClientRect();

    const br =
      b.getBoundingClientRect();


    return !(
      ar.right < br.left ||
      ar.left > br.right ||
      ar.bottom < br.top ||
      ar.top > br.bottom
    );

  }


  /* =====================================
     ENEMY HIT PLAYER
  ===================================== */

  function playerHit() {

    lives--;

    livesText.textContent =
      "❤️".repeat(
        Math.max(
          0,
          lives
        )
      );


    explosion(
      playerX,
      space.clientHeight - 65
    );


    if (
      lives <= 0
    ) {

      finish();

    }

  }


  /* =====================================
     GAME OVER
  ===================================== */

  function finish() {

    if (!running)
      return;

    running = false;


    if (animationId) {

      cancelAnimationFrame(
        animationId
      );

    }


    gameOver(
      score
    );

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    scoreText.textContent =
      score;

    wave =
      Math.floor(
        score / 100
      ) + 1;


    waveText.textContent =
      wave;


    enemySpeed =
      1.7 +
      wave * .25;


    setScore(
      score,
      0
    );

  }


  /* =====================================
     GAME LOOP
  ===================================== */

  function loop(time) {

    if (!running)
      return;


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


    shootTimer +=
      delta;


    spawnTimer +=
      delta;


    /* SPAWN */

    const spawnRate =
      Math.max(
        22,
        55 - wave * 3
      );


    if (
      spawnTimer >
      spawnRate
    ) {

      createEnemy();

      spawnTimer = 0;

    }


    /* BULLETS */

    for (
      let i =
        bulletsList.length - 1;

      i >= 0;

      i--
    ) {

      const bullet =
        bulletsList[i];


      bullet.y -=
        8 * delta;


      bullet.element.style.top =
        `${bullet.y}px`;


      if (
        bullet.y < -30
      ) {

        bullet.element.remove();

        bulletsList.splice(
          i,
          1
        );

        continue;

      }


      /* BULLET VS ENEMY */

      for (
        let j =
          enemiesList.length - 1;

        j >= 0;

        j--
      ) {

        const enemy =
          enemiesList[j];


        if (
          hit(
            bullet.element,
            enemy.element
          )
        ) {

          explosion(
            enemy.x,
            enemy.y
          );


          bullet.element.remove();

          enemy.element.remove();


          bulletsList.splice(
            i,
            1
          );

          enemiesList.splice(
            j,
            1
          );


          score += 10;

          updateScore();

          break;

        }

      }

    }


    /* ENEMIES */

    for (
      let i =
        enemiesList.length - 1;

      i >= 0;

      i--
    ) {

      const enemy =
        enemiesList[i];


      enemy.y +=
        enemySpeed * delta;


      enemy.element.style.top =
        `${enemy.y}px`;


      if (
        hit(
          ship,
          enemy.element
        )
      ) {

        explosion(
          enemy.x,
          enemy.y
        );


        enemy.element.remove();

        enemiesList.splice(
          i,
          1
        );


        playerHit();

        continue;

      }


      if (
        enemy.y >
        space.clientHeight + 50
      ) {

        enemy.element.remove();

        enemiesList.splice(
          i,
          1
        );

      }

    }


    updateScore();


    animationId =
      requestAnimationFrame(
        loop
      );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(event) {

    if (
      event.key ===
        "ArrowLeft" ||
      event.key.toLowerCase() ===
        "a"
    ) {

      moveLeft();

    }


    if (
      event.key ===
        "ArrowRight" ||
      event.key.toLowerCase() ===
        "d"
    ) {

      moveRight();

    }


    if (
      event.code ===
      "Space"
    ) {

      event.preventDefault();

      shoot();

    }

  }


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

      moveLeft();

    }


    if (
      action ===
      "right"
    ) {

      moveRight();

    }


    if (
      action ===
      "action"
    ) {

      shoot();

    }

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


    if (animationId) {

      cancelAnimationFrame(
        animationId
      );

    }


    bulletsList.forEach(
      item =>
        item.element.remove()
    );


    enemiesList.forEach(
      item =>
        item.element.remove()
    );


    bulletsList = [];

    enemiesList = [];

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