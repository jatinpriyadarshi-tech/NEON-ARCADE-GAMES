/* =========================================
   NEON BREAKOUT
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
    <div class="breakout-game">

      <div class="breakout-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="breakoutScore1">0</strong>
        </div>

        <div>
          <small>LEVEL</small>
          <strong id="breakoutLevel">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "LIVES"}
          </small>
          <strong id="breakoutScore2">
            ${mode === 2 ? "0" : "❤️❤️❤️"}
          </strong>
        </div>

      </div>


      <div
        id="breakoutBoard"
        class="breakout-board"
      >

        <div
          id="breakoutBricks"
          class="breakout-bricks"
        ></div>

        <div
          id="breakoutBall1"
          class="breakout-ball ball-one"
        ></div>

        <div
          id="breakoutBall2"
          class="breakout-ball ball-two"
        ></div>

        <div
          id="breakoutPaddle1"
          class="breakout-paddle paddle-one"
        ></div>

        <div
          id="breakoutPaddle2"
          class="breakout-paddle paddle-two"
        ></div>

      </div>


      <div
        id="breakoutMessage"
        class="breakout-message"
      >
        SPACE / TAP TO START
      </div>


      <div class="breakout-help">
        P1:
        <span>A D / ← →</span>

        ${
          mode === 2
            ? `
              <b>•</b>
              P2:
              <span>J L</span>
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

    .breakout-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 40%,
          #19142b,
          #050608 75%
        );
    }


    .breakout-hud {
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
        rgba(5,5,8,.92);

      border:
        1px solid #302b3b;

      border-radius: 8px;

      text-align: center;
    }


    .breakout-hud div {
      min-width: 70px;
    }


    .breakout-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .breakout-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 17px;
    }


    .breakout-board {
      position: absolute;

      inset: 0;

      overflow: hidden;

      border:
        1px solid
        rgba(255,255,255,.03);
    }


    .breakout-board::before {
      content: "";

      position: absolute;

      inset: 0;

      background:
        linear-gradient(
          rgba(255,255,255,.02)
          1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(255,255,255,.02)
          1px,
          transparent 1px
        );

      background-size:
        45px 45px;
    }


    .breakout-brick {
      position: absolute;

      border-radius: 4px;

      border:
        1px solid
        rgba(255,255,255,.22);

      box-shadow:
        inset 0 1px
        rgba(255,255,255,.25),

        0 0 8px
        rgba(255,255,255,.08);

      transition:
        transform .1s,
        opacity .1s;
    }


    .breakout-brick.hit {
      animation:
        brickHit .12s
        ease-out;
    }


    @keyframes brickHit {

      0% {
        transform: scale(1);
      }

      50% {
        transform: scale(.85);
      }

      100% {
        transform: scale(1);
      }

    }


    .breakout-ball {
      width: 12px;
      height: 12px;

      position: absolute;

      z-index: 25;

      border-radius: 50%;

      background: white;

      box-shadow:
        0 0 10px white,
        0 0 25px #00efff;
    }


    .ball-two {
      display: none;

      box-shadow:
        0 0 10px white,
        0 0 25px #ff147d;
    }


    .breakout-paddle {
      width: 95px;
      height: 12px;

      position: absolute;

      bottom: 28px;

      z-index: 30;

      border-radius: 7px;

      background:
        linear-gradient(
          90deg,
          #007986,
          #00efff,
          #007986
        );

      box-shadow:
        0 0 15px
        rgba(0,239,255,.5);
    }


    .paddle-one {
      left: 25%;
    }


    .paddle-two {
      display: none;

      background:
        linear-gradient(
          90deg,
          #8e0848,
          #ff147d,
          #8e0848
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.5);
    }


    .breakout-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #555;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .breakout-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #414752;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .breakout-help span {
      color: #8a929f;
    }


    .breakout-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .breakout-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .breakout-hud div {
        min-width: 55px;
      }


      .breakout-hud strong {
        font-size: 14px;
      }


      .breakout-paddle {
        width: 80px;
      }


      .breakout-message {
        bottom: 85px;
      }


      .breakout-help {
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
      "#breakoutBoard"
    );

  const bricksContainer =
    container.querySelector(
      "#breakoutBricks"
    );

  const ball1 =
    container.querySelector(
      "#breakoutBall1"
    );

  const ball2 =
    container.querySelector(
      "#breakoutBall2"
    );

  const paddle1 =
    container.querySelector(
      "#breakoutPaddle1"
    );

  const paddle2 =
    container.querySelector(
      "#breakoutPaddle2"
    );

  const score1Text =
    container.querySelector(
      "#breakoutScore1"
    );

  const score2Text =
    container.querySelector(
      "#breakoutScore2"
    );

  const levelText =
    container.querySelector(
      "#breakoutLevel"
    );

  const message =
    container.querySelector(
      "#breakoutMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let started = false;

  let animationId = null;

  let lastTime =
    performance.now();

  let score1 = 0;

  let score2 = 0;

  let lives = 3;

  let level = 1;

  let keys = {};

  let bricks = [];


  const p1 = {

    x:
      board.clientWidth * .25,

    width: 95

  };


  const p2 = {

    x:
      board.clientWidth * .75,

    width: 95

  };


  const b1 = {

    x:
      board.clientWidth * .25,

    y:
      board.clientHeight - 65,

    vx: 4,

    vy: -4,

    active: true

  };


  const b2 = {

    x:
      board.clientWidth * .75,

    y:
      board.clientHeight - 65,

    vx: -4,

    vy: -4,

    active: false

  };


  /* =====================================
     CREATE BRICKS
  ===================================== */

  function createBricks() {

    bricksContainer.innerHTML =
      "";

    bricks = [];


    const rows =
      Math.min(
        4 + level,
        7
      );

    const cols = 9;

    const gap = 5;

    const padding = 15;

    const brickWidth =
      (
        board.clientWidth -
        padding * 2 -
        gap *
          (cols - 1)
      ) / cols;

    const brickHeight = 20;


    const colors = [

      "#ff147d",
      "#ff4e9b",
      "#ffe600",
      "#5cff9d",
      "#00efff",
      "#8b7cff",
      "#ff7b00"

    ];


    for (
      let row = 0;
      row < rows;
      row++
    ) {

      for (
        let col = 0;
        col < cols;
        col++
      ) {

        const element =
          document.createElement(
            "div"
          );


        element.className =
          "breakout-brick";


        const x =
          padding +
          col *
            (
              brickWidth +
              gap
            );


        const y =
          75 +
          row *
            (
              brickHeight +
              gap
            );


        element.style.left =
          `${x}px`;

        element.style.top =
          `${y}px`;

        element.style.width =
          `${brickWidth}px`;

        element.style.height =
          `${brickHeight}px`;

        element.style.background =
          colors[
            row %
            colors.length
          ];


        bricksContainer.appendChild(
          element
        );


        bricks.push({

          element,

          x,

          y,

          width:
            brickWidth,

          height:
            brickHeight,

          alive: true

        });

      }

    }

  }


  /* =====================================
     RESET BALL
  ===================================== */

  function resetBall(
    ball,
    player
  ) {

    ball.x =
      player.x +
      player.width / 2;

    ball.y =
      board.clientHeight -
      65;


    ball.vx =
      Math.random() > .5
        ? 4
        : -4;

    ball.vy =
      -4;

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

    levelText.textContent =
      level;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     MOVE PADDLES
  ===================================== */

  function updatePaddles(
    delta
  ) {

    if (
      keys["a"] ||
      keys["arrowleft"]
    ) {

      p1.x -=
        7 * delta;

    }


    if (
      keys["d"] ||
      keys["arrowright"]
    ) {

      p1.x +=
        7 * delta;

    }


    if (
      mode === 2
    ) {

      if (
        keys["j"]
      ) {

        p2.x -=
          7 * delta;

      }


      if (
        keys["l"]
      ) {

        p2.x +=
          7 * delta;

      }

    }


    /*
      Simple AI for 1 player.
    */

    if (
      mode === 1
    ) {

      const target =
        b1.x;


      const center =
        p1.x +
        p1.width / 2;


      if (
        target >
        center + 5
      ) {

        p1.x +=
          4.2 * delta;

      }


      if (
        target <
        center - 5
      ) {

        p1.x -=
          4.2 * delta;

      }

    }


    p1.x =
      Math.max(
        p1.width / 2,
        Math.min(
          board.clientWidth -
          p1.width / 2,
          p1.x
        )
      );


    p2.x =
      Math.max(
        p2.width / 2,
        Math.min(
          board.clientWidth -
          p2.width / 2,
          p2.x
        )
      );


    paddle1.style.left =
      `${p1.x - p1.width / 2}px`;


    if (
      mode === 2
    ) {

      paddle2.style.left =
        `${p2.x - p2.width / 2}px`;

    }

  }


  /* =====================================
     PADDLE COLLISION
  ===================================== */

  function paddleCollision(
    ball,
    paddle
  ) {

    const paddleLeft =
      paddle.x -
      paddle.width / 2;

    const paddleRight =
      paddle.x +
      paddle.width / 2;

    const paddleTop =
      board.clientHeight -
      28 -
      12;


    return (

      ball.vy > 0 &&

      ball.x + 12 >=
        paddleLeft &&

      ball.x <=
        paddleRight &&

      ball.y + 12 >=
        paddleTop &&

      ball.y <=
        paddleTop + 12

    );

  }


  /* =====================================
     BRICK COLLISION
  ===================================== */

  function brickCollision(
    ball,
    owner
  ) {

    for (
      const brick of
      bricks
    ) {

      if (
        !brick.alive
      ) {

        continue;

      }


      const hit =

        ball.x + 12 >
          brick.x &&

        ball.x <
          brick.x +
          brick.width &&

        ball.y + 12 >
          brick.y &&

        ball.y <
          brick.y +
          brick.height;


      if (
        hit
      ) {

        brick.alive =
          false;


        brick.element.style.opacity =
          "0";


        setTimeout(
          () => {

            brick.element.remove();

          },
          100
        );


        if (
          owner === 1
        ) {

          score1 += 10;

        } else {

          score2 += 10;

        }


        ball.vy =
          -ball.vy;


        updateScore();


        break;

      }

    }

  }


  /* =====================================
     UPDATE BALL
  ===================================== */

  function updateBall(
    ball,
    element,
    owner,
    delta
  ) {

    if (
      !ball.active
    ) {

      return;

    }


    ball.x +=
      ball.vx *
      delta;

    ball.y +=
      ball.vy *
      delta;


    /* LEFT */

    if (
      ball.x <= 0
    ) {

      ball.x = 0;

      ball.vx =
        Math.abs(
          ball.vx
        );

    }


    /* RIGHT */

    if (
      ball.x >=
      board.clientWidth -
      12
    ) {

      ball.x =
        board.clientWidth -
        12;

      ball.vx =
        -Math.abs(
          ball.vx
        );

    }


    /* TOP */

    if (
      ball.y <= 0
    ) {

      ball.y = 0;

      ball.vy =
        Math.abs(
          ball.vy
        );

    }


    /* PADDLE */

    const paddle =
      owner === 1
        ? p1
        : p2;


    if (
      paddleCollision(
        ball,
        paddle
      )
    ) {

      ball.y =
        board.clientHeight -
        28 -
        12 -
        12;


      ball.vy =
        -Math.abs(
          ball.vy
        );


      const hit =
        (
          ball.x -
          paddle.x
        ) /
        (
          paddle.width / 2
        );


      ball.vx =
        hit * 6;

    }


    /* BRICKS */

    brickCollision(
      ball,
      owner
    );


    /* BOTTOM */

    if (
      ball.y >
      board.clientHeight
    ) {

      ball.active =
        false;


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

                resetBall(
                  b1,
                  p1
                );

                b1.active =
                  true;

              }

            },
            500
          );

        }

      }

    }


    element.style.left =
      `${ball.x}px`;

    element.style.top =
      `${ball.y}px`;

  }


  /* =====================================
     CHECK LEVEL
  ===================================== */

  function checkLevel() {

    const remaining =
      bricks.filter(
        brick =>
          brick.alive
      ).length;


    if (
      remaining === 0
    ) {

      level++;


      if (
        level > 5
      ) {

        finish();

        return;

      }


      createBricks();


      resetBall(
        b1,
        p1
      );


      b1.active =
        true;


      if (
        mode === 2
      ) {

        resetBall(
          b2,
          p2
        );

        b2.active =
          true;

      }


      updateScore();

    }

  }


  /* =====================================
     START
  ===================================== */

  function startGame() {

    if (
      started
    ) {

      return;

    }


    started = true;

    message.textContent =
      "BREAK THE BRICKS";


    resetBall(
      b1,
      p1
    );


    b1.active =
      true;


    if (
      mode === 2
    ) {

      resetBall(
        b2,
        p2
      );

      b2.active =
        true;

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
      "GAME OVER";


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

      startGame();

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

      startGame();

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


    updatePaddles(
      delta
    );


    if (
      started
    ) {

      updateBall(
        b1,
        ball1,
        1,
        delta
      );


      if (
        mode === 2
      ) {

        updateBall(
          b2,
          ball2,
          2,
          delta
        );

      }


      checkLevel();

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

  }


  /* =====================================
     INIT
  ===================================== */

  createBricks();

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