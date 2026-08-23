/* =========================================
   NEON FLAPPY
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
    <div class="flappy-game">

      <div class="flappy-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="flappyScore1">0</strong>
        </div>

        <div>
          <small>BEST</small>
          <strong id="flappyBest">0</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "MODE"}
          </small>
          <strong id="flappyScore2">
            ${mode === 2 ? "0" : "1P"}
          </strong>
        </div>

      </div>


      <div
        id="flappyBoard"
        class="flappy-board"
      >

        <div class="flappy-stars"></div>

        <div
          id="bird1"
          class="flappy-bird bird-one"
        >
          <span></span>
        </div>

        <div
          id="bird2"
          class="flappy-bird bird-two"
        >
          <span></span>
        </div>

        <div
          id="pipes"
          class="flappy-pipes"
        ></div>

        <div class="flappy-ground"></div>

      </div>


      <div
        id="flappyMessage"
        class="flappy-message"
      >
        SPACE / TAP TO FLY
      </div>


      <div class="flappy-help">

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

    .flappy-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        linear-gradient(
          180deg,
          #081329 0%,
          #10294a 55%,
          #1a101e 100%
        );
    }


    .flappy-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 40;

      display: flex;

      gap: 30px;

      padding: 9px 18px;

      background:
        rgba(5,5,8,.88);

      border:
        1px solid #29364b;

      border-radius: 8px;

      text-align: center;
    }


    .flappy-hud div {
      min-width: 65px;
    }


    .flappy-hud small {
      display: block;

      color: #617087;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .flappy-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 18px;
    }


    .flappy-board {
      position: absolute;

      inset: 0;

      overflow: hidden;
    }


    .flappy-stars {
      position: absolute;

      inset: 0;

      background:
        radial-gradient(
          circle,
          rgba(255,255,255,.8)
          1px,
          transparent 1px
        );

      background-size:
        70px 70px;

      opacity: .25;
    }


    .flappy-ground {
      position: absolute;

      left: 0;
      right: 0;
      bottom: 0;

      height: 42px;

      z-index: 20;

      background:
        repeating-linear-gradient(
          90deg,
          #15191f 0 30px,
          #20252c 30px 60px
        );

      border-top:
        2px solid
        #ffe600;

      box-shadow:
        0 -5px 20px
        rgba(255,230,0,.15);
    }


    .flappy-bird {
      width: 32px;
      height: 24px;

      position: absolute;

      z-index: 25;

      border-radius:
        50% 55% 50% 45%;

      transition:
        transform .05s linear;

      box-shadow:
        0 0 12px
        rgba(255,230,0,.5);
    }


    .bird-one {
      background:
        linear-gradient(
          135deg,
          #ffe600,
          #ff8c00
        );
    }


    .bird-two {
      background:
        linear-gradient(
          135deg,
          #ff4e9b,
          #b00055
        );

      display: none;
    }


    .flappy-bird::before {
      content: "";

      position: absolute;

      width: 7px;
      height: 7px;

      right: 5px;
      top: 5px;

      border-radius: 50%;

      background: white;
    }


    .flappy-bird::after {
      content: "";

      position: absolute;

      right: -9px;
      top: 8px;

      border-left:
        10px solid
        #ff7b00;

      border-top:
        5px solid
        transparent;

      border-bottom:
        5px solid
        transparent;
    }


    .flappy-bird span {
      width: 15px;
      height: 8px;

      position: absolute;

      left: 4px;
      bottom: 1px;

      border-radius:
        50%;

      background:
        rgba(255,255,255,.5);

      transform:
        rotate(-15deg);
    }


    .flappy-pipes {
      position: absolute;

      inset: 0;

      z-index: 15;
    }


    .flappy-pipe {
      position: absolute;

      width: 55px;

      background:
        linear-gradient(
          90deg,
          #006b46,
          #00c878,
          #006b46
        );

      border:
        1px solid
        rgba(92,255,157,.5);

      box-shadow:
        0 0 12px
        rgba(0,200,120,.25);
    }


    .flappy-pipe-cap {
      position: absolute;

      left: -6px;

      width: 67px;
      height: 18px;

      background:
        linear-gradient(
          90deg,
          #005b3b,
          #00e38a,
          #005b3b
        );

      border:
        1px solid
        rgba(92,255,157,.6);

      border-radius: 3px;
    }


    .flappy-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #687689;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .flappy-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #4b5564;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .flappy-help span {
      color: #8a96a5;
    }


    .flappy-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .flappy-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .flappy-hud div {
        min-width: 55px;
      }


      .flappy-hud strong {
        font-size: 14px;
      }


      .flappy-message {
        bottom: 85px;
      }


      .flappy-help {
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
      "#flappyBoard"
    );

  const bird1 =
    container.querySelector(
      "#bird1"
    );

  const bird2 =
    container.querySelector(
      "#bird2"
    );

  const pipesContainer =
    container.querySelector(
      "#pipes"
    );

  const score1Text =
    container.querySelector(
      "#flappyScore1"
    );

  const score2Text =
    container.querySelector(
      "#flappyScore2"
    );

  const bestText =
    container.querySelector(
      "#flappyBest"
    );

  const message =
    container.querySelector(
      "#flappyMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();

  let pipeTimer = 0;

  let score1 = 0;

  let score2 = 0;

  let best = 0;

  let keys = {};


  /* =====================================
     BIRDS
  ===================================== */

  const bird1State = {

    x: 130,

    y:
      board.clientHeight * .45,

    velocity: 0,

    alive: true

  };


  const bird2State = {

    x: 180,

    y:
      board.clientHeight * .55,

    velocity: 0,

    alive: true

  };


  /* =====================================
     CONSTANTS
  ===================================== */

  const gravity = 0.42;

  const jumpPower = -7.5;

  const pipeWidth = 55;

  const gap = 150;

  const groundHeight = 42;


  /* =====================================
     PIPES
  ===================================== */

  let pipes = [];


  function createPipe() {

    const boardHeight =
      board.clientHeight;


    const minGapTop = 90;

    const maxGapTop =
      boardHeight -
      groundHeight -
      gap -
      80;


    const gapTop =
      minGapTop +
      Math.random() *
      (
        maxGapTop -
        minGapTop
      );


    const pipe = {

      x:
        board.clientWidth + 20,

      gapTop,

      gapBottom:
        gapTop + gap,

      scored1: false,

      scored2: false,

      topElement: null,

      bottomElement: null

    };


    /* TOP PIPE */

    const top =
      document.createElement(
        "div"
      );

    top.className =
      "flappy-pipe";


    top.style.left =
      `${pipe.x}px`;

    top.style.top =
      `0px`;

    top.style.height =
      `${pipe.gapTop}px`;


    const topCap =
      document.createElement(
        "div"
      );

    topCap.className =
      "flappy-pipe-cap";

    topCap.style.bottom =
      "-1px";


    top.appendChild(
      topCap
    );


    /* BOTTOM PIPE */

    const bottom =
      document.createElement(
        "div"
      );

    bottom.className =
      "flappy-pipe";


    bottom.style.left =
      `${pipe.x}px`;

    bottom.style.top =
      `${pipe.gapBottom}px`;

    bottom.style.bottom =
      `${groundHeight}px`;


    const bottomCap =
      document.createElement(
        "div"
      );

    bottomCap.className =
      "flappy-pipe-cap";

    bottomCap.style.top =
      "-1px";


    bottom.appendChild(
      bottomCap
    );


    pipesContainer.appendChild(
      top
    );

    pipesContainer.appendChild(
      bottom
    );


    pipe.topElement =
      top;

    pipe.bottomElement =
      bottom;


    pipes.push(
      pipe
    );

  }


  /* =====================================
     JUMP
  ===================================== */

  function jumpPlayer1() {

    if (
      !running ||
      getPaused() ||
      !bird1State.alive
    ) {

      return;

    }


    bird1State.velocity =
      jumpPower;

  }


  function jumpPlayer2() {

    if (
      mode !== 2 ||
      !running ||
      getPaused() ||
      !bird2State.alive
    ) {

      return;

    }


    bird2State.velocity =
      jumpPower;

  }


  /* =====================================
     COLLISION
  ===================================== */

  function birdCollision(
    bird
  ) {

    const birdLeft =
      bird.x;

    const birdRight =
      bird.x + 32;

    const birdTop =
      bird.y;

    const birdBottom =
      bird.y + 24;


    /*
      Ground / ceiling
    */

    if (
      birdTop <= 0 ||
      birdBottom >=
        board.clientHeight -
        groundHeight
    ) {

      return true;

    }


    for (
      const pipe of pipes
    ) {

      const pipeLeft =
        pipe.x;

      const pipeRight =
        pipe.x +
        pipeWidth;


      const horizontal =
        birdRight >
          pipeLeft &&
        birdLeft <
          pipeRight;


      if (
        !horizontal
      ) {

        continue;

      }


      if (
        birdTop <
          pipe.gapTop ||
        birdBottom >
          pipe.gapBottom
      ) {

        return true;

      }

    }


    return false;

  }


  /* =====================================
     UPDATE BIRD
  ===================================== */

  function updateBird(
    bird,
    element,
    delta
  ) {

    if (
      !bird.alive
    ) {

      return;

    }


    bird.velocity +=
      gravity *
      delta;


    bird.y +=
      bird.velocity *
      delta;


    element.style.left =
      `${bird.x}px`;

    element.style.top =
      `${bird.y}px`;


    const rotation =
      Math.max(
        -25,
        Math.min(
          80,
          bird.velocity * 5
        )
      );


    element.style.transform =
      `rotate(${rotation}deg)`;


    if (
      birdCollision(
        bird
      )
    ) {

      bird.alive = false;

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

    bestText.textContent =
      best;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     SCORE PIPES
  ===================================== */

  function scorePipes() {

    for (
      const pipe of pipes
    ) {

      const center =
        pipe.x +
        pipeWidth / 2;


      if (
        !pipe.scored1 &&
        center <
          bird1State.x
      ) {

        pipe.scored1 = true;

        score1++;

        best =
          Math.max(
            best,
            score1
          );

      }


      if (
        mode === 2 &&
        !pipe.scored2 &&
        center <
          bird2State.x
      ) {

        pipe.scored2 = true;

        score2++;

        best =
          Math.max(
            best,
            score2
          );

      }

    }

  }


  /* =====================================
     REMOVE PIPES
  ===================================== */

  function updatePipes(
    delta
  ) {

    for (
      const pipe of pipes
    ) {

      pipe.x -=
        3.2 *
        delta;


      pipe.topElement.style.left =
        `${pipe.x}px`;

      pipe.bottomElement.style.left =
        `${pipe.x}px`;

    }


    pipes =
      pipes.filter(
        pipe => {

          if (
            pipe.x <
            -pipeWidth - 20
          ) {

            pipe.topElement.remove();

            pipe.bottomElement.remove();

            return false;

          }

          return true;

        }
      );

  }


  /* =====================================
     CHECK GAME OVER
  ===================================== */

  function checkGameOver() {

    if (
      mode === 1
    ) {

      if (
        !bird1State.alive
      ) {

        finish();

      }

      return;

    }


    /*
      In 2P mode, the match
      ends when both birds
      are dead.
    */

    if (
      !bird1State.alive &&
      !bird2State.alive
    ) {

      finish();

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


    updateScore();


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

      jumpPlayer1();

    }


    if (
      event.key ===
      "w"
    ) {

      jumpPlayer1();

    }


    if (
      mode === 2 &&
      event.key ===
      "ArrowUp"
    ) {

      event.preventDefault();

      jumpPlayer2();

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

      jumpPlayer1();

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


    pipeTimer +=
      delta;


    /*
      Create a new pipe
      approximately every
      100 frames.
    */

    if (
      pipeTimer > 100
    ) {

      createPipe();

      pipeTimer = 0;

    }


    updateBird(
      bird1State,
      bird1,
      delta
    );


    if (
      mode === 2
    ) {

      bird2.style.display =
        "block";


      updateBird(
        bird2State,
        bird2,
        delta
      );

    }


    updatePipes(
      delta
    );


    scorePipes();

    updateScore();

    checkGameOver();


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


    pipes.forEach(
      pipe => {

        pipe.topElement.remove();

        pipe.bottomElement.remove();

      }
    );

  }


  /* =====================================
     START
  ===================================== */

  if (
    mode === 2
  ) {

    bird2.style.display =
      "block";

  }


  updateScore();


  createPipe();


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