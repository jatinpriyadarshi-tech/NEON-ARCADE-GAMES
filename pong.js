/* =========================================
   NEON PONG
   1 PLAYER = VS AI
   2 PLAYERS = LOCAL VS
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="pong-game">

      <div class="pong-hud">

        <div class="pong-score">
          <small>PLAYER 1</small>
          <strong id="pongP1">0</strong>
        </div>

        <div class="pong-vs">
          VS
        </div>

        <div class="pong-score">
          <small>
            ${mode === 1 ? "COMPUTER" : "PLAYER 2"}
          </small>
          <strong id="pongP2">0</strong>
        </div>

      </div>

      <div
        id="pongBoard"
        class="pong-board"
      >

        <div class="pong-center-line"></div>

        <div
          id="pongPaddle1"
          class="pong-paddle pong-left"
        ></div>

        <div
          id="pongPaddle2"
          class="pong-paddle pong-right"
        ></div>

        <div
          id="pongBall"
          class="pong-ball"
        ></div>

      </div>

      <div class="pong-help">

        <span>W / S</span>
        PLAYER 1

        <b>•</b>

        ${
          mode === 1
            ? "AI"
            : "↑ / ↓ PLAYER 2"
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

    .pong-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      display: flex;
      align-items: center;
      justify-content: center;

      overflow: hidden;

      background:
        radial-gradient(
          circle,
          #111d27,
          #050608 70%
        );
    }

    .pong-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 20;

      display: flex;
      align-items: center;

      gap: 35px;

      padding: 9px 18px;

      background:
        rgba(5,5,8,.88);

      border:
        1px solid #292933;

      border-radius: 8px;
    }

    .pong-score {
      min-width: 70px;

      text-align: center;
    }

    .pong-score small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }

    .pong-score strong {
      display: block;

      margin-top: 3px;

      color: #00efff;

      font-size: 22px;
    }

    .pong-vs {
      color: #444;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;
    }

    .pong-board {
      width:
        min(850px, 88%);

      height:
        min(480px, 75vh);

      min-height: 400px;

      position: relative;

      overflow: hidden;

      background:
        linear-gradient(
          90deg,
          #071013,
          #0b171a 50%,
          #071013
        );

      border:
        1px solid #26383c;

      box-shadow:
        inset 0 0 80px
        rgba(0,239,255,.05),

        0 20px 80px
        rgba(0,0,0,.5);
    }

    .pong-board::before,
    .pong-board::after {
      content: "";

      position: absolute;

      left: 0;
      right: 0;

      height: 1px;

      background:
        rgba(0,239,255,.3);

      box-shadow:
        0 0 15px
        rgba(0,239,255,.2);
    }

    .pong-board::before {
      top: 0;
    }

    .pong-board::after {
      bottom: 0;
    }

    .pong-center-line {
      position: absolute;

      top: 0;
      bottom: 0;

      left: 50%;

      border-left:
        2px dashed
        rgba(255,255,255,.14);
    }

    .pong-paddle {
      width: 12px;
      height: 90px;

      position: absolute;

      top: 50%;

      transform:
        translateY(-50%);

      border-radius: 5px;

      background:
        linear-gradient(
          #00efff,
          #008d99
        );

      box-shadow:
        0 0 15px
        rgba(0,239,255,.7);
    }

    .pong-left {
      left: 18px;
    }

    .pong-right {
      right: 18px;

      background:
        linear-gradient(
          #ff147d,
          #9b084e
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.7);
    }

    .pong-ball {
      width: 15px;
      height: 15px;

      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      background: #fff;

      box-shadow:
        0 0 10px #fff,
        0 0 25px #00efff;
    }

    .pong-help {
      position: absolute;

      bottom: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }

    .pong-help span {
      color: #888;
    }

    .pong-help b {
      margin: 0 10px;

      color: #333;
    }

    @media(max-width:600px) {

      .pong-board {
        width: 94%;
        height: 400px;
        min-height: 400px;
      }

      .pong-paddle {
        height: 70px;
      }

      .pong-hud {
        gap: 12px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#pongBoard"
    );

  const paddle1 =
    container.querySelector(
      "#pongPaddle1"
    );

  const paddle2 =
    container.querySelector(
      "#pongPaddle2"
    );

  const ball =
    container.querySelector(
      "#pongBall"
    );

  const score1 =
    container.querySelector(
      "#pongP1"
    );

  const score2 =
    container.querySelector(
      "#pongP2"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let player1Y =
    board.clientHeight / 2;

  let player2Y =
    board.clientHeight / 2;

  let ballX =
    board.clientWidth / 2;

  let ballY =
    board.clientHeight / 2;

  let ballVX =
    Math.random() > .5
      ? 5
      : -5;

  let ballVY =
    Math.random() > .5
      ? 3
      : -3;

  let scoreP1 = 0;

  let scoreP2 = 0;

  let keys = {};

  let animationId = null;

  let lastTime =
    performance.now();


  /* =====================================
     CONSTANTS
  ===================================== */

  const paddleHeight = 90;

  const paddleSpeed = 7;

  const ballSize = 15;


  /* =====================================
     POSITION
  ===================================== */

  function updatePaddles() {

    const max =
      board.clientHeight -
      paddleHeight / 2;

    player1Y =
      Math.max(
        paddleHeight / 2,
        Math.min(
          max,
          player1Y
        )
      );

    player2Y =
      Math.max(
        paddleHeight / 2,
        Math.min(
          max,
          player2Y
        )
      );


    paddle1.style.top =
      `${player1Y}px`;

    paddle2.style.top =
      `${player2Y}px`;

  }


  function updateBall() {

    ball.style.left =
      `${ballX}px`;

    ball.style.top =
      `${ballY}px`;

  }


  updatePaddles();
  updateBall();


  /* =====================================
     RESET BALL
  ===================================== */

  function resetBall(
    direction
  ) {

    ballX =
      board.clientWidth / 2;

    ballY =
      board.clientHeight / 2;


    ballVX =
      direction *
      5;


    ballVY =
      Math.random() > .5
        ? 3
        : -3;


    updateBall();

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1.textContent =
      scoreP1;

    score2.textContent =
      scoreP2;


    setScore(
      scoreP1,
      scoreP2
    );

  }


  /* =====================================
     WIN
  ===================================== */

  function checkWinner() {

    if (
      scoreP1 >= 7
    ) {

      running = false;

      gameOver(
        scoreP1
      );

      return true;

    }


    if (
      scoreP2 >= 7
    ) {

      running = false;

      gameOver(
        scoreP2
      );

      return true;

    }


    return false;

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
      event.key ===
      "ArrowUp" ||
      event.key ===
      "ArrowDown"
    ) {

      event.preventDefault();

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
     CONTROL
  ===================================== */

  function control(
    action
  ) {

    if (
      action ===
      "left"
    ) {

      player1Y -=
        45;

    }


    if (
      action ===
      "right"
    ) {

      player1Y +=
        45;

    }


    if (
      action ===
      "action"
    ) {

      if (mode === 2) {

        player2Y -=
          45;

      }

    }


    updatePaddles();

  }


  /* =====================================
     COLLISION HELPERS
  ===================================== */

  function paddleCollision(
    paddle,
    paddleY,
    leftSide
  ) {

    const paddleX =
      leftSide
        ? 18
        : board.clientWidth - 30;


    const paddleTop =
      paddleY -
      paddleHeight / 2;


    const paddleBottom =
      paddleY +
      paddleHeight / 2;


    const ballLeft =
      ballX -
      ballSize / 2;

    const ballRight =
      ballX +
      ballSize / 2;

    const ballTop =
      ballY -
      ballSize / 2;

    const ballBottom =
      ballY +
      ballSize / 2;


    const horizontal =
      leftSide

        ? ballLeft <=
            paddleX + 12 &&
          ballRight >=
            paddleX

        : ballRight >=
            paddleX &&
          ballLeft <=
            paddleX + 12;


    const vertical =
      ballBottom >=
        paddleTop &&
      ballTop <=
        paddleBottom;


    return (
      horizontal &&
      vertical
    );

  }


  /* =====================================
     GAME LOOP
  ===================================== */

  function loop(
    time
  ) {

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


    /* PLAYER 1 */

    if (
      keys["w"]
    ) {

      player1Y -=
        paddleSpeed *
        delta;

    }


    if (
      keys["s"]
    ) {

      player1Y +=
        paddleSpeed *
        delta;

    }


    if (
      keys["arrowup"] &&
      mode === 2
    ) {

      player2Y -=
        paddleSpeed *
        delta;

    }


    if (
      keys["arrowdown"] &&
      mode === 2
    ) {

      player2Y +=
        paddleSpeed *
        delta;

    }


    /* AI */

    if (
      mode === 1
    ) {

      const target =
        ballY;

      const difference =
        target -
        player2Y;


      player2Y +=
        difference *
        0.055 *
        delta;

    }


    updatePaddles();


    /* BALL */

    ballX +=
      ballVX *
      delta;

    ballY +=
      ballVY *
      delta;


    /* TOP / BOTTOM */

    if (
      ballY <=
      ballSize / 2
    ) {

      ballY =
        ballSize / 2;

      ballVY =
        Math.abs(ballVY);

    }


    if (
      ballY >=
      board.clientHeight -
      ballSize / 2
    ) {

      ballY =
        board.clientHeight -
        ballSize / 2;

      ballVY =
        -Math.abs(ballVY);

    }


    /* PLAYER 1 COLLISION */

    if (
      ballVX < 0 &&
      paddleCollision(
        paddle1,
        player1Y,
        true
      )
    ) {

      ballX = 35;

      ballVX =
        Math.abs(ballVX) *
        1.03;


      const offset =
        ballY -
        player1Y;


      ballVY =
        offset *
        0.12;

    }


    /* PLAYER 2 COLLISION */

    if (
      ballVX > 0 &&
      paddleCollision(
        paddle2,
        player2Y,
        false
      )
    ) {

      ballX =
        board.clientWidth -
        35;

      ballVX =
        -Math.abs(ballVX) *
        1.03;


      const offset =
        ballY -
        player2Y;


      ballVY =
        offset *
        0.12;

    }


    /* LEFT SCORE */

    if (
      ballX < -20
    ) {

      scoreP2++;

      updateScore();

      if (
        !checkWinner()
      ) {

        resetBall(1);

      }

    }


    /* RIGHT SCORE */

    if (
      ballX >
      board.clientWidth + 20
    ) {

      scoreP1++;

      updateScore();

      if (
        !checkWinner()
      ) {

        resetBall(-1);

      }

    }


    updateBall();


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