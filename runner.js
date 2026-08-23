/* =========================================
   NEON RUNNER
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
    <div class="runner-game">

      <div class="runner-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="runnerScore1">0</strong>
        </div>

        <div>
          <small>DISTANCE</small>
          <strong id="runnerDistance">0</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "SPEED"}
          </small>
          <strong id="runnerScore2">
            ${mode === 2 ? "0" : "1x"}
          </strong>
        </div>

      </div>


      <div
        id="runnerBoard"
        class="runner-board"
      >

        <div class="runner-sky"></div>

        <div class="runner-city city-one"></div>
        <div class="runner-city city-two"></div>

        <div class="runner-ground"></div>

        <div
          id="runnerPlayer1"
          class="runner-player runner-one"
        >
          <div class="runner-head"></div>
          <div class="runner-body"></div>
          <div class="runner-leg leg-one"></div>
          <div class="runner-leg leg-two"></div>
        </div>

        <div
          id="runnerPlayer2"
          class="runner-player runner-two"
        >
          <div class="runner-head"></div>
          <div class="runner-body"></div>
          <div class="runner-leg leg-one"></div>
          <div class="runner-leg leg-two"></div>
        </div>

        <div
          id="runnerObjects"
          class="runner-objects"
        ></div>

      </div>


      <div
        id="runnerMessage"
        class="runner-message"
      >
        SPACE / W / ↑ TO JUMP
      </div>


      <div class="runner-help">

        P1:
        <span>SPACE / W</span>

        ${
          mode === 2
            ? `
              <b>•</b>
              P2:
              <span>↑</span>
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

    .runner-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        linear-gradient(
          180deg,
          #090d1c,
          #151229 55%,
          #08080d
        );
    }


    .runner-hud {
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
        rgba(5,5,8,.9);

      border:
        1px solid #2c2b42;

      border-radius: 8px;

      text-align: center;
    }


    .runner-hud div {
      min-width: 65px;
    }


    .runner-hud small {
      display: block;

      color: #55566a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .runner-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .runner-sky {
      position: absolute;

      inset: 0;

      background:
        radial-gradient(
          circle at 75% 20%,
          rgba(255,230,0,.12),
          transparent 20%
        );
    }


    .runner-sky::before {
      content: "";

      position: absolute;

      width: 70px;
      height: 70px;

      right: 14%;
      top: 17%;

      border-radius: 50%;

      background:
        #ffe600;

      box-shadow:
        0 0 50px
        rgba(255,230,0,.3);

      opacity: .8;
    }


    .runner-city {
      position: absolute;

      left: 0;
      right: 0;

      bottom: 90px;

      height: 160px;

      opacity: .35;

      background:
        repeating-linear-gradient(
          90deg,
          #121527 0 45px,
          #090b15 45px 85px,
          #17192c 85px 125px
        );
    }


    .city-two {
      bottom: 65px;

      height: 110px;

      opacity: .5;

      transform:
        scaleX(1.15);
    }


    .runner-ground {
      position: absolute;

      left: 0;
      right: 0;
      bottom: 0;

      height: 90px;

      background:
        repeating-linear-gradient(
          90deg,
          #0b0d13 0 40px,
          #141722 40px 80px
        );

      border-top:
        2px solid
        #00efff;

      box-shadow:
        0 -5px 25px
        rgba(0,239,255,.12);
    }


    .runner-ground::before {
      content: "";

      position: absolute;

      left: 0;
      right: 0;

      top: 22px;

      height: 2px;

      background:
        repeating-linear-gradient(
          90deg,
          transparent 0 35px,
          #555 35px 65px,
          transparent 65px 100px
        );

      animation:
        roadMove .5s
        linear infinite;
    }


    @keyframes roadMove {

      from {
        transform:
          translateX(0);
      }

      to {
        transform:
          translateX(-100px);
      }

    }


    .runner-player {
      width: 38px;
      height: 75px;

      position: absolute;

      bottom: 90px;

      z-index: 20;
    }


    .runner-one {
      left: 18%;
    }


    .runner-two {
      left: 27%;

      display: none;
    }


    .runner-head {
      width: 25px;
      height: 25px;

      position: absolute;

      left: 7px;
      top: 0;

      border-radius: 50%;

      background: #ddd;

      border:
        2px solid #272933;
    }


    .runner-body {
      width: 29px;
      height: 38px;

      position: absolute;

      left: 5px;
      top: 23px;

      border-radius:
        8px 8px 4px 4px;

      background:
        linear-gradient(
          #00efff,
          #007f8b
        );

      box-shadow:
        0 0 14px
        rgba(0,239,255,.35);
    }


    .runner-two .runner-body {
      background:
        linear-gradient(
          #ff147d,
          #8f0848
        );

      box-shadow:
        0 0 14px
        rgba(255,20,125,.35);
    }


    .runner-leg {
      width: 8px;
      height: 28px;

      position: absolute;

      top: 57px;

      border-radius: 5px;

      background: #555b68;

      transform-origin:
        top center;
    }


    .leg-one {
      left: 9px;

      animation:
        runLeg .18s
        linear infinite
        alternate;
    }


    .leg-two {
      right: 7px;

      animation:
        runLeg .18s
        linear .09s
        infinite
        alternate;
    }


    @keyframes runLeg {

      from {
        transform:
          rotate(30deg);
      }

      to {
        transform:
          rotate(-30deg);
      }

    }


    .runner-player.jump
    .runner-leg {
      animation: none;
    }


    .runner-player.dead {
      filter:
        grayscale(1)
        brightness(.5);

      transform:
        rotate(80deg);
    }


    .runner-objects {
      position: absolute;

      inset: 0;

      z-index: 15;
    }


    .runner-obstacle {
      position: absolute;

      bottom: 90px;

      width: 28px;

      height: 45px;

      background:
        linear-gradient(
          90deg,
          #ff147d,
          #ff4e9b,
          #9b084e
        );

      border:
        1px solid
        rgba(255,255,255,.3);

      box-shadow:
        0 0 12px
        rgba(255,20,125,.4);

      border-radius:
        4px 4px 2px 2px;
    }


    .runner-obstacle::before {
      content: "";

      position: absolute;

      left: -6px;
      right: -6px;

      top: 5px;

      height: 4px;

      background:
        #ff4e9b;

      box-shadow:
        0 15px #ff4e9b;
    }


    .runner-coin {
      width: 22px;
      height: 22px;

      position: absolute;

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          white,
          #ffe600 40%,
          #ff9900
        );

      box-shadow:
        0 0 15px
        #ffe600;

      animation:
        coinSpin .7s
        linear infinite;
    }


    @keyframes coinSpin {

      0% {
        transform:
          rotateY(0);
      }

      100% {
        transform:
          rotateY(360deg);
      }

    }


    .runner-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 60;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .runner-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 60;

      color: #424957;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .runner-help span {
      color: #8992a0;
    }


    .runner-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .runner-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .runner-hud div {
        min-width: 55px;
      }


      .runner-hud strong {
        font-size: 14px;
      }


      .runner-message {
        bottom: 85px;
      }


      .runner-help {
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
      "#runnerBoard"
    );

  const player1 =
    container.querySelector(
      "#runnerPlayer1"
    );

  const player2 =
    container.querySelector(
      "#runnerPlayer2"
    );

  const objects =
    container.querySelector(
      "#runnerObjects"
    );

  const score1Text =
    container.querySelector(
      "#runnerScore1"
    );

  const score2Text =
    container.querySelector(
      "#runnerScore2"
    );

  const distanceText =
    container.querySelector(
      "#runnerDistance"
    );

  const message =
    container.querySelector(
      "#runnerMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();

  let spawnTimer = 0;

  let distance = 0;

  let score1 = 0;

  let score2 = 0;

  let speed = 5;

  let keys = {};


  const p1 = {

    x: 0,

    y: 0,

    velocityY: 0,

    grounded: true,

    alive: true

  };


  const p2 = {

    x: 0,

    y: 0,

    velocityY: 0,

    grounded: true,

    alive: true

  };


  let obstacles = [];


  /* =====================================
     CONSTANTS
  ===================================== */

  const gravity = 0.55;

  const jumpPower = -10;

  const ground = 90;


  /* =====================================
     INIT
  ===================================== */

  function initPlayers() {

    p1.x =
      board.clientWidth * .18;

    p1.y = 0;


    p2.x =
      board.clientWidth * .27;

    p2.y = 0;


    if (
      mode === 2
    ) {

      player2.style.display =
        "block";

    }

  }


  initPlayers();


  /* =====================================
     JUMP
  ===================================== */

  function jump(
    player
  ) {

    if (
      !running ||
      getPaused() ||
      !player.alive ||
      !player.grounded
    ) {

      return;

    }


    player.velocityY =
      jumpPower;

    player.grounded =
      false;

  }


  /* =====================================
     SPAWN OBSTACLE
  ===================================== */

  function spawnObject() {

    const obstacle =
      document.createElement(
        "div"
      );


    const isCoin =
      Math.random() <
      0.35;


    obstacle.className =
      isCoin
        ? "runner-coin"
        : "runner-obstacle";


    const x =
      board.clientWidth + 30;


    const height =
      isCoin
        ? 120 +
          Math.random() *
          90
        : 0;


    obstacle.style.left =
      `${x}px`;


    if (
      isCoin
    ) {

      obstacle.style.bottom =
        `${ground + height}px`;

    }


    objects.appendChild(
      obstacle
    );


    obstacles.push({

      element: obstacle,

      x,

      width:
        isCoin
          ? 22
          : 28,

      height:
        isCoin
          ? 22
          : 45,

      isCoin,

      scored1: false,

      scored2: false

    });

  }


  /* =====================================
     UPDATE PLAYER
  ===================================== */

  function updatePlayer(
    player,
    element,
    delta
  ) {

    if (
      !player.alive
    ) {

      return;

    }


    player.velocityY +=
      gravity *
      delta;


    player.y +=
      player.velocityY *
      delta;


    if (
      player.y >= 0
    ) {

      player.y = 0;

      player.velocityY = 0;

      player.grounded =
        true;

    }


    element.style.bottom =
      `${ground + player.y}px`;


    if (
      !player.grounded
    ) {

      element.classList.add(
        "jump"
      );

    } else {

      element.classList.remove(
        "jump"
      );

    }

  }


  /* =====================================
     COLLISION
  ===================================== */

  function collision(
    player,
    object
  ) {

    const playerLeft =
      player.x;

    const playerRight =
      player.x + 38;


    const playerBottom =
      board.clientHeight -
      ground -
      player.y;


    const playerTop =
      playerBottom -
      75;


    const objectLeft =
      object.x;

    const objectRight =
      object.x +
      object.width;


    const objectBottom =
      object.isCoin
        ? board.clientHeight -
          (
            ground +
            120
          )
        : board.clientHeight -
          ground -
          object.height;


    const objectTop =
      objectBottom -
      object.height;


    return (

      playerRight >
        objectLeft &&

      playerLeft <
        objectRight &&

      playerBottom >
        objectTop &&

      playerTop <
        objectBottom

    );

  }


  /* =====================================
     UPDATE OBJECTS
  ===================================== */

  function updateObjects(
    delta
  ) {

    for (
      const object of
      obstacles
    ) {

      object.x -=
        speed *
        delta;


      object.element.style.left =
        `${object.x}px`;

    }


    obstacles =
      obstacles.filter(
        object => {

          if (
            object.x <
            -80
          ) {

            object.element.remove();

            return false;

          }

          return true;

        }
      );

  }


  /* =====================================
     CHECK PLAYER
  ===================================== */

  function checkPlayer(
    player,
    playerElement,
    playerNumber
  ) {

    if (
      !player.alive
    ) {

      return;

    }


    for (
      const object of
      obstacles
    ) {

      if (
        collision(
          player,
          object
        )
      ) {

        if (
          object.isCoin
        ) {

          if (
            playerNumber === 1
          ) {

            score1 += 10;

            object.scored1 = true;

          } else {

            score2 += 10;

            object.scored2 = true;

          }


          object.element.remove();


          object.x = -100;


          updateScore();


        } else {

          player.alive = false;

          playerElement.classList.add(
            "dead"
          );

        }

      }

    }

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      score2;

    distanceText.textContent =
      Math.floor(
        distance
      );


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     GAME OVER
  ===================================== */

  function finish() {

    if (
      !running
    ) {

      return;

    }


    running = false;


    message.textContent =
      "RUN OVER";


    const finalScore =
      mode === 1

        ? Math.max(
            score1,
            Math.floor(
              distance
            )
          )

        : Math.max(
            score1,
            score2,
            Math.floor(
              distance
            )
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

      jump(
        p1
      );

    }


    if (
      event.key.toLowerCase() ===
      "w"
    ) {

      jump(
        p1
      );

    }


    if (
      mode === 2 &&
      event.key ===
      "ArrowUp"
    ) {

      event.preventDefault();

      jump(
        p2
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
      "action"
    ) {

      jump(
        p1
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


    distance +=
      0.06 *
      delta;


    speed =
      Math.min(
        11,
        5 +
        distance / 500
      );


    spawnTimer +=
      delta;


    if (
      spawnTimer >
      70 +
      Math.random() * 40
    ) {

      spawnObject();

      spawnTimer = 0;

    }


    updatePlayer(
      p1,
      player1,
      delta
    );


    if (
      mode === 2
    ) {

      updatePlayer(
        p2,
        player2,
        delta
      );

    }


    updateObjects(
      delta
    );


    checkPlayer(
      p1,
      player1,
      1
    );


    if (
      mode === 2
    ) {

      checkPlayer(
        p2,
        player2,
        2
      );

    }


    /*
      1P:
      Player dies = game over.

      2P:
      Game continues until
      both players die.
    */

    if (
      mode === 1 &&
      !p1.alive
    ) {

      finish();

    }


    if (
      mode === 2 &&
      !p1.alive &&
      !p2.alive
    ) {

      finish();

    }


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


    obstacles.forEach(
      object => {

        object.element.remove();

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