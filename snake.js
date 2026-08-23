/* =========================================
   NEON SNAKE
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
    <div class="snake-game">

      <div class="snake-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="snakeScore1">0</strong>
        </div>

        <div class="snake-title">
          🐍 NEON SNAKE
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "BEST"}
          </small>
          <strong id="snakeScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="snakeBoard"
        class="snake-board"
      ></div>


      <div class="snake-help">

        <span>
          P1: W A S D
        </span>

        ${
          mode === 2
            ? `<b>•</b><span>P2: ARROWS</span>`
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

    .snake-game {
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
          #071d1d,
          #050708 70%
        );
    }


    .snake-hud {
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
        rgba(4,8,8,.9);

      border:
        1px solid #203536;

      border-radius: 8px;

      text-align: center;
    }


    .snake-hud small {
      display: block;

      color: #4e6666;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .snake-hud strong {
      display: block;

      margin-top: 4px;

      color: #5cff9d;

      font-size: 19px;
    }


    .snake-title {
      color: #5cff9d;

      font-size: 10px;
      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .snake-board {
      width:
        min(500px, 88vw);

      aspect-ratio: 1 / 1;

      position: relative;

      display: grid;

      grid-template-columns:
        repeat(20, 1fr);

      grid-template-rows:
        repeat(20, 1fr);

      overflow: hidden;

      background:
        linear-gradient(
          90deg,
          rgba(92,255,157,.025) 1px,
          transparent 1px
        ),
        linear-gradient(
          rgba(92,255,157,.025) 1px,
          transparent 1px
        ),
        #061010;

      background-size:
        5% 5%;

      border:
        1px solid #274343;

      box-shadow:
        0 0 50px
        rgba(92,255,157,.07),

        inset 0 0 50px
        rgba(0,0,0,.5);
    }


    .snake-cell {
      width: 100%;
      height: 100%;

      position: relative;
    }


    .snake-p1 {

      width: 90%;
      height: 90%;

      margin: 5%;

      background:
        linear-gradient(
          135deg,
          #5cff9d,
          #00c878
        );

      border-radius: 3px;

      box-shadow:
        0 0 8px
        rgba(92,255,157,.8);
    }


    .snake-p1-head {

      border-radius:
        5px;

      box-shadow:
        0 0 15px
        #5cff9d;
    }


    .snake-p2 {

      width: 90%;
      height: 90%;

      margin: 5%;

      background:
        linear-gradient(
          135deg,
          #ff4e9b,
          #d50060
        );

      border-radius: 3px;

      box-shadow:
        0 0 8px
        rgba(255,20,125,.8);
    }


    .snake-p2-head {

      border-radius:
        5px;

      box-shadow:
        0 0 15px
        #ff147d;
    }


    .snake-food {

      width: 75%;
      height: 75%;

      margin: 12.5%;

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          white,
          #ffe600 35%,
          #ff9900 70%
        );

      box-shadow:
        0 0 10px
        #ffe600,

        0 0 25px
        rgba(255,230,0,.5);

      animation:
        foodPulse .65s
        ease-in-out infinite
        alternate;
    }


    @keyframes foodPulse {

      from {
        transform: scale(.75);
      }

      to {
        transform: scale(1);
      }

    }


    .snake-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      color: #405050;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .snake-help span {
      color: #708080;
    }


    .snake-help b {
      margin: 0 10px;

      color: #333;
    }


    @media(max-width:600px) {

      .snake-hud {
        gap: 10px;
        padding: 8px 10px;
      }

      .snake-title {
        font-size: 8px;
      }

      .snake-hud strong {
        font-size: 15px;
      }

      .snake-help {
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
      "#snakeBoard"
    );

  const score1Text =
    container.querySelector(
      "#snakeScore1"
    );

  const score2Text =
    container.querySelector(
      "#snakeScore2"
    );


  /* =====================================
     CONSTANTS
  ===================================== */

  const SIZE = 20;


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();

  let moveTimer = 0;

  let moveDelay = 125;


  let score1 = 0;

  let score2 = 0;


  let snake1 = [

    {
      x: 5,
      y: 10
    },

    {
      x: 4,
      y: 10
    },

    {
      x: 3,
      y: 10
    }

  ];


  let direction1 = {
    x: 1,
    y: 0
  };


  let nextDirection1 = {
    x: 1,
    y: 0
  };


  let snake2 = [

    {
      x: 14,
      y: 10
    },

    {
      x: 15,
      y: 10
    },

    {
      x: 16,
      y: 10
    }

  ];


  let direction2 = {
    x: -1,
    y: 0
  };


  let nextDirection2 = {
    x: -1,
    y: 0
  };


  let food = {
    x: 10,
    y: 5
  };


  /* =====================================
     RANDOM FOOD
  ===================================== */

  function randomFood() {

    let position;

    do {

      position = {

        x:
          Math.floor(
            Math.random() * SIZE
          ),

        y:
          Math.floor(
            Math.random() * SIZE
          )

      };

    } while (
      snake1.some(
        part =>
          part.x === position.x &&
          part.y === position.y
      ) ||

      (
        mode === 2 &&
        snake2.some(
          part =>
            part.x === position.x &&
            part.y === position.y
        )
      )
    );


    food =
      position;

  }


  /* =====================================
     DRAW
  ===================================== */

  function draw() {

    board.innerHTML = "";


    /* GRID */

    for (
      let y = 0;
      y < SIZE;
      y++
    ) {

      for (
        let x = 0;
        x < SIZE;
        x++
      ) {

        const cell =
          document.createElement(
            "div"
          );

        cell.className =
          "snake-cell";


        /* FOOD */

        if (
          food.x === x &&
          food.y === y
        ) {

          const foodElement =
            document.createElement(
              "div"
            );

          foodElement.className =
            "snake-food";

          cell.appendChild(
            foodElement
          );

        }


        /* PLAYER 1 */

        const p1 =
          snake1.find(
            part =>
              part.x === x &&
              part.y === y
          );


        if (p1) {

          const body =
            document.createElement(
              "div"
            );

          body.className =
            "snake-p1";


          if (
            snake1[0].x === x &&
            snake1[0].y === y
          ) {

            body.classList.add(
              "snake-p1-head"
            );

          }


          cell.appendChild(
            body
          );

        }


        /* PLAYER 2 */

        if (
          mode === 2
        ) {

          const p2 =
            snake2.find(
              part =>
                part.x === x &&
                part.y === y
            );


          if (p2) {

            const body =
              document.createElement(
                "div"
              );

            body.className =
              "snake-p2";


            if (
              snake2[0].x === x &&
              snake2[0].y === y
            ) {

              body.classList.add(
                "snake-p2-head"
              );

            }


            cell.appendChild(
              body
            );

          }

        }


        board.appendChild(
          cell
        );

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


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     CHANGE DIRECTION
  ===================================== */

  function setDirection1(
    x,
    y
  ) {

    if (
      direction1.x === -x &&
      direction1.y === -y
    ) {

      return;

    }


    nextDirection1 = {
      x,
      y
    };

  }


  function setDirection2(
    x,
    y
  ) {

    if (
      direction2.x === -x &&
      direction2.y === -y
    ) {

      return;

    }


    nextDirection2 = {
      x,
      y
    };

  }


  /* =====================================
     COLLISION
  ===================================== */

  function outside(
    head
  ) {

    return (
      head.x < 0 ||
      head.x >= SIZE ||
      head.y < 0 ||
      head.y >= SIZE
    );

  }


  function hitBody(
    head,
    snake
  ) {

    return snake.some(
      part =>
        part.x === head.x &&
        part.y === head.y
    );

  }


  /* =====================================
     MOVE PLAYER 1
  ===================================== */

  function moveSnake1() {

    direction1 =
      nextDirection1;


    const head = {

      x:
        snake1[0].x +
        direction1.x,

      y:
        snake1[0].y +
        direction1.y

    };


    if (
      outside(head) ||
      hitBody(
        head,
        snake1
      ) ||
      (
        mode === 2 &&
        hitBody(
          head,
          snake2
        )
      )
    ) {

      finish(
        2
      );

      return;

    }


    snake1.unshift(
      head
    );


    if (
      head.x === food.x &&
      head.y === food.y
    ) {

      score1 += 10;

      randomFood();

    } else {

      snake1.pop();

    }

  }


  /* =====================================
     MOVE PLAYER 2
  ===================================== */

  function moveSnake2() {

    if (
      mode !== 2
    ) {

      return;

    }


    direction2 =
      nextDirection2;


    const head = {

      x:
        snake2[0].x +
        direction2.x,

      y:
        snake2[0].y +
        direction2.y

    };


    if (
      outside(head) ||
      hitBody(
        head,
        snake2
      ) ||
      hitBody(
        head,
        snake1
      )
    ) {

      finish(
        1
      );

      return;

    }


    snake2.unshift(
      head
    );


    if (
      head.x === food.x &&
      head.y === food.y
    ) {

      score2 += 10;

      randomFood();

    } else {

      snake2.pop();

    }

  }


  /* =====================================
     END GAME
  ===================================== */

  function finish(
    winner
  ) {

    if (!running)
      return;


    running = false;


    if (
      animationId
    ) {

      cancelAnimationFrame(
        animationId
      );

    }


    if (
      mode === 1
    ) {

      gameOver(
        score1
      );

    } else {

      gameOver(
        winner === 1
          ? score1
          : score2
      );

    }

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    const key =
      event.key.toLowerCase();


    /* P1 */

    if (
      key === "w"
    ) {

      setDirection1(
        0,
        -1
      );

    }


    if (
      key === "s"
    ) {

      setDirection1(
        0,
        1
      );

    }


    if (
      key === "a"
    ) {

      setDirection1(
        -1,
        0
      );

    }


    if (
      key === "d"
    ) {

      setDirection1(
        1,
        0
      );

    }


    /* P2 */

    if (
      mode === 2
    ) {

      if (
        event.key ===
        "ArrowUp"
      ) {

        event.preventDefault();

        setDirection2(
          0,
          -1
        );

      }


      if (
        event.key ===
        "ArrowDown"
      ) {

        event.preventDefault();

        setDirection2(
          0,
          1
        );

      }


      if (
        event.key ===
        "ArrowLeft"
      ) {

        event.preventDefault();

        setDirection2(
          -1,
          0
        );

      }


      if (
        event.key ===
        "ArrowRight"
      ) {

        event.preventDefault();

        setDirection2(
          1,
          0
        );

      }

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

      setDirection1(
        -1,
        0
      );

    }


    if (
      action ===
      "right"
    ) {

      setDirection1(
        1,
        0
      );

    }


    if (
      action ===
      "action"
    ) {

      /*
        Mobile action button
        changes vertical direction.
      */

      if (
        direction1.y === 0
      ) {

        setDirection1(
          0,
          1
        );

      } else {

        setDirection1(
          0,
          -direction1.y
        );

      }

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


    if (
      getPaused()
    ) {

      lastTime =
        time;

      animationId =
        requestAnimationFrame(
          loop
        );

      return;

    }


    const delta =
      time -
      lastTime;


    if (
      delta >=
      moveDelay
    ) {

      lastTime =
        time;


      moveSnake1();


      if (
        running &&
        mode === 2
      ) {

        moveSnake2();

      }


      updateScore();

      draw();

    }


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

  }


  /* =====================================
     START
  ===================================== */

  randomFood();

  draw();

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