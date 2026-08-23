/* =========================================
   NEON BRICK BREAKER
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="brick-game">

      <div class="brick-hud">

        <div>
          <small>SCORE</small>
          <strong id="brickScore">0</strong>
        </div>

        <div>
          <small>LIVES</small>
          <strong id="brickLives">❤️❤️❤️</strong>
        </div>

        <div>
          <small>LEVEL</small>
          <strong id="brickLevel">1</strong>
        </div>

      </div>


      <div
        id="brickBoard"
        class="brick-board"
      >

        <div
          id="brickPaddle"
          class="brick-paddle"
        ></div>

        <div
          id="brickBall"
          class="brick-ball"
        ></div>

        <div
          id="brickBlocks"
        ></div>

      </div>


      <div class="brick-help">
        ← → / A D &nbsp; MOVE PADDLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .brick-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      display: flex;
      align-items: center;
      justify-content: center;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 30%,
          #201527,
          #050608 70%
        );
    }


    .brick-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 30;

      display: flex;

      gap: 35px;

      padding: 9px 18px;

      background:
        rgba(5,5,8,.9);

      border:
        1px solid #2b2834;

      border-radius: 8px;

      text-align: center;
    }


    .brick-hud div {
      min-width: 65px;
    }


    .brick-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .brick-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 16px;
    }


    .brick-board {
      width:
        min(700px, 90vw);

      height:
        min(500px, 75vh);

      min-height: 420px;

      position: relative;

      overflow: hidden;

      background:
        linear-gradient(
          180deg,
          #10101b,
          #08080d
        );

      border:
        1px solid #302c38;

      box-shadow:
        inset 0 0 70px
        rgba(255,20,125,.04);
    }


    .brick-board::before {
      content: "";

      position: absolute;

      inset: 0;

      background:
        radial-gradient(
          white 1px,
          transparent 1px
        );

      background-size:
        65px 65px;

      opacity: .12;
    }


    .brick-paddle {
      width: 110px;
      height: 13px;

      position: absolute;

      left: 50%;
      bottom: 25px;

      transform:
        translateX(-50%);

      border-radius: 7px;

      background:
        linear-gradient(
          90deg,
          #00a8b5,
          #00efff,
          #00a8b5
        );

      box-shadow:
        0 0 15px
        rgba(0,239,255,.7);
    }


    .brick-ball {
      width: 13px;
      height: 13px;

      position: absolute;

      border-radius: 50%;

      background: white;

      box-shadow:
        0 0 10px white,
        0 0 25px #00efff;
    }


    .brick {
      position: absolute;

      border-radius: 4px;

      border:
        1px solid
        rgba(255,255,255,.18);

      box-shadow:
        inset 0 1px
        rgba(255,255,255,.2),

        0 0 8px
        rgba(255,255,255,.08);

      transition:
        opacity .1s;
    }


    .brick-hit {
      animation:
        brickBreak .15s
        ease-out forwards;
    }


    @keyframes brickBreak {

      from {
        transform: scale(1);
        opacity: 1;
      }

      to {
        transform: scale(1.4);
        opacity: 0;
      }

    }


    .brick-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    @media(max-width:600px) {

      .brick-hud {
        gap: 10px;
        padding: 8px;
      }

      .brick-board {
        width: 94%;
        height: 450px;
      }

      .brick-paddle {
        width: 85px;
      }

      .brick-help {
        bottom: 65px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#brickBoard"
    );

  const paddle =
    container.querySelector(
      "#brickPaddle"
    );

  const ball =
    container.querySelector(
      "#brickBall"
    );

  const blocks =
    container.querySelector(
      "#brickBlocks"
    );

  const scoreText =
    container.querySelector(
      "#brickScore"
    );

  const livesText =
    container.querySelector(
      "#brickLives"
    );

  const levelText =
    container.querySelector(
      "#brickLevel"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();


  let paddleX =
    board.clientWidth / 2;


  let ballX =
    board.clientWidth / 2;

  let ballY =
    board.clientHeight - 70;


  let ballVX = 4;

  let ballVY = -4;


  let score = 0;

  let lives = 3;

  let level = 1;

  let keys = {};


  let brickList = [];


  /* =====================================
     CONSTANTS
  ===================================== */

  const paddleWidth = 110;

  const paddleHeight = 13;

  const ballSize = 13;


  /* =====================================
     CREATE BRICKS
  ===================================== */

  function createBricks() {

    blocks.innerHTML = "";

    brickList = [];


    const rows =
      Math.min(
        4 + level,
        7
      );

    const cols = 8;

    const gap = 6;

    const sidePadding = 18;

    const brickWidth =
      (
        board.clientWidth -
        sidePadding * 2 -
        gap * (cols - 1)
      ) / cols;

    const brickHeight = 22;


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
          "brick";


        const colors = [

          "#ff147d",
          "#ff4f9a",
          "#ffe600",
          "#5cff9d",
          "#00efff",
          "#8b7cff",
          "#ff7b00"

        ];


        element.style.background =
          colors[
            row % colors.length
          ];


        element.style.left =
          `${
            sidePadding +
            col *
              (
                brickWidth +
                gap
              )
          }px`;


        element.style.top =
          `${
            55 +
            row *
              (
                brickHeight +
                gap
              )
          }px`;


        element.style.width =
          `${brickWidth}px`;


        element.style.height =
          `${brickHeight}px`;


        blocks.appendChild(
          element
        );


        brickList.push({

          element,

          x:
            sidePadding +
            col *
              (
                brickWidth +
                gap
              ),

          y:
            55 +
            row *
              (
                brickHeight +
                gap
              ),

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

  function resetBall() {

    ballX =
      board.clientWidth / 2;

    ballY =
      board.clientHeight - 70;


    ballVX =
      Math.random() > .5
        ? 4
        : -4;


    ballVY =
      -4;


    updateObjects();

  }


  /* =====================================
     UPDATE OBJECTS
  ===================================== */

  function updateObjects() {

    paddleX =
      Math.max(
        paddleWidth / 2,
        Math.min(
          board.clientWidth -
            paddleWidth / 2,
          paddleX
        )
      );


    ballX =
      Math.max(
        0,
        Math.min(
          board.clientWidth -
            ballSize,
          ballX
        )
      );


    paddle.style.left =
      `${paddleX}px`;


    ball.style.left =
      `${ballX}px`;

    ball.style.top =
      `${ballY}px`;

  }


  /* =====================================
     MOVE PADDLE
  ===================================== */

  function moveLeft() {

    if (
      !running ||
      getPaused()
    ) return;


    paddleX -= 45;

    updateObjects();

  }


  function moveRight() {

    if (
      !running ||
      getPaused()
    ) return;


    paddleX += 45;

    updateObjects();

  }


  /* =====================================
     RECT COLLISION
  ===================================== */

  function rectangleCollision(
    ballX,
    ballY,
    brick
  ) {

    return (

      ballX <
        brick.x +
        brick.width &&

      ballX +
        ballSize >
        brick.x &&

      ballY <
        brick.y +
        brick.height &&

      ballY +
        ballSize >
        brick.y

    );

  }


  /* =====================================
     PADDLE COLLISION
  ===================================== */

  function paddleCollision() {

    const paddleLeft =
      paddleX -
      paddleWidth / 2;

    const paddleRight =
      paddleX +
      paddleWidth / 2;

    const paddleTop =
      board.clientHeight -
      25 -
      paddleHeight;


    return (

      ballX +
        ballSize >=
        paddleLeft &&

      ballX <=
        paddleRight &&

      ballY +
        ballSize >=
        paddleTop &&

      ballY <=
        paddleTop +
        paddleHeight &&

      ballVY > 0

    );

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    scoreText.textContent =
      score;

    livesText.textContent =
      "❤️".repeat(
        Math.max(
          0,
          lives
        )
      );

    levelText.textContent =
      level;


    setScore(
      score,
      0
    );

  }


  /* =====================================
     LEVEL COMPLETE
  ===================================== */

  function checkLevel() {

    const remaining =
      brickList.filter(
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

        running = false;

        gameOver(
          score
        );

        return;

      }


      ballVX *=
        1.08;

      ballVY *=
        1.08;


      createBricks();

      resetBall();

    }

  }


  /* =====================================
     LIFE LOST
  ===================================== */

  function loseLife() {

    lives--;

    updateScore();


    if (
      lives <= 0
    ) {

      running = false;

      gameOver(
        score
      );

      return;

    }


    resetBall();

  }


  /* =====================================
     BRICK HIT
  ===================================== */

  function hitBrick(
    brick
  ) {

    brick.alive = false;


    brick.element.classList.add(
      "brick-hit"
    );


    setTimeout(
      () => {

        brick.element.remove();

      },
      150
    );


    score += 10;


    updateScore();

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
      "ArrowLeft" ||
      event.key ===
      "ArrowRight"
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
     MOBILE CONTROL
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


    /* KEYBOARD */

    if (
      keys["a"] ||
      keys["arrowleft"]
    ) {

      paddleX -=
        7 * delta;

    }


    if (
      keys["d"] ||
      keys["arrowright"]
    ) {

      paddleX +=
        7 * delta;

    }


    /* BALL */

    ballX +=
      ballVX *
      delta;

    ballY +=
      ballVY *
      delta;


    /* LEFT / RIGHT */

    if (
      ballX <= 0
    ) {

      ballX = 0;

      ballVX =
        Math.abs(
          ballVX
        );

    }


    if (
      ballX >=
      board.clientWidth -
      ballSize
    ) {

      ballX =
        board.clientWidth -
        ballSize;

      ballVX =
        -Math.abs(
          ballVX
        );

    }


    /* TOP */

    if (
      ballY <= 0
    ) {

      ballY = 0;

      ballVY =
        Math.abs(
          ballVY
        );

    }


    /* PADDLE */

    if (
      paddleCollision()
    ) {

      ballY =
        board.clientHeight -
        25 -
        paddleHeight -
        ballSize;


      ballVY =
        -Math.abs(
          ballVY
        );


      const hitPosition =
        (
          ballX -
          paddleX
        ) /
        (
          paddleWidth / 2
        );


      ballVX =
        hitPosition * 6;

    }


    /* BRICKS */

    for (
      const brick of
      brickList
    ) {

      if (
        !brick.alive
      ) {

        continue;

      }


      if (
        rectangleCollision(
          ballX,
          ballY,
          brick
        )
      ) {

        hitBrick(
          brick
        );


        /*
          Decide whether the
          ball hit the top/bottom
          or left/right side.
        */

        const centerX =
          ballX +
          ballSize / 2;

        const centerY =
          ballY +
          ballSize / 2;


        const brickCenterX =
          brick.x +
          brick.width / 2;

        const brickCenterY =
          brick.y +
          brick.height / 2;


        const dx =
          centerX -
          brickCenterX;

        const dy =
          centerY -
          brickCenterY;


        if (
          Math.abs(dx) >
          Math.abs(dy)
        ) {

          ballVX =
            -ballVX;

        } else {

          ballVY =
            -ballVY;

        }


        break;

      }

    }


    /* BOTTOM */

    if (
      ballY >
      board.clientHeight
    ) {

      loseLife();

    }


    updateObjects();

    updateScore();

    checkLevel();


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

  createBricks();

  resetBall();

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