/* =========================================
   NEON AIM CHALLENGE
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
    <div class="aim-game">

      <div class="aim-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="aimScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="aimTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "TARGETS"}
          </small>
          <strong id="aimScore2">
            0
          </strong>
        </div>

      </div>


      <div
        id="aimBoard"
        class="aim-board"
      ></div>


      <div
        id="aimMessage"
        class="aim-message"
      >
        CLICK THE TARGETS
      </div>


      <div class="aim-help">
        CLICK / TAP TARGETS AS FAST AS POSSIBLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .aim-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #101a28,
          #050608 72%
        );
    }


    .aim-hud {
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
        rgba(5,5,8,.92);

      border:
        1px solid #29333c;

      border-radius: 8px;

      text-align: center;
    }


    .aim-hud div {
      min-width: 70px;
    }


    .aim-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .aim-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 18px;
    }


    .aim-board {
      position: absolute;

      inset: 0;

      overflow: hidden;

      cursor: crosshair;

      background:
        linear-gradient(
          rgba(0,239,255,.025)
          1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(0,239,255,.025)
          1px,
          transparent 1px
        );

      background-size:
        45px 45px;
    }


    .aim-board::after {
      content: "";

      position: absolute;

      inset: 0;

      pointer-events: none;

      background:
        radial-gradient(
          circle,
          transparent 30%,
          rgba(0,0,0,.4)
        );
    }


    .aim-target {
      width: 58px;
      height: 58px;

      position: absolute;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          #fff 0%,
          #ffe600 14%,
          #ff147d 35%,
          #70103d 58%,
          #111 60%
        );

      border:
        2px solid
        rgba(255,255,255,.65);

      box-shadow:
        0 0 15px
        rgba(255,20,125,.8),

        0 0 30px
        rgba(255,230,0,.25);

      z-index: 10;

      animation:
        targetAppear .12s
        ease-out;
    }


    .aim-target::before,
    .aim-target::after {

      content: "";

      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      background:
        rgba(255,255,255,.7);

    }


    .aim-target::before {
      width: 70px;
      height: 1px;
    }


    .aim-target::after {
      width: 1px;
      height: 70px;
    }


    @keyframes targetAppear {

      from {
        transform:
          translate(-50%, -50%)
          scale(.2);

        opacity: 0;
      }

      to {
        transform:
          translate(-50%, -50%)
          scale(1);

        opacity: 1;
      }

    }


    .aim-hit {
      position: absolute;

      width: 20px;
      height: 20px;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      border:
        2px solid
        #5cff9d;

      pointer-events: none;

      animation:
        hitExpand .3s
        ease-out forwards;

      z-index: 20;
    }


    @keyframes hitExpand {

      from {
        width: 10px;
        height: 10px;

        opacity: 1;
      }

      to {
        width: 75px;
        height: 75px;

        opacity: 0;
      }

    }


    .aim-popup {

      position: absolute;

      transform:
        translate(-50%, -50%);

      color: #5cff9d;

      font-size: 18px;

      font-weight: 900;

      pointer-events: none;

      z-index: 25;

      animation:
        popupUp .55s
        ease-out forwards;

      text-shadow:
        0 0 12px
        #5cff9d;
    }


    @keyframes popupUp {

      from {
        opacity: 1;

        transform:
          translate(-50%, -50%);
      }

      to {
        opacity: 0;

        transform:
          translate(-50%, -100px);
      }

    }


    .aim-message {

      position: absolute;

      left: 50%;
      bottom: 55px;

      transform:
        translateX(-50%);

      z-index: 30;

      color: #555;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .aim-help {

      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 30;

      color: #3f454b;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    @media(max-width:600px) {

      .aim-hud {

        gap: 10px;

        padding:
          8px 10px;

      }


      .aim-hud div {

        min-width: 55px;

      }


      .aim-hud strong {

        font-size: 14px;

      }


      .aim-target {

        width: 52px;
        height: 52px;

      }


      .aim-message {

        bottom: 70px;

      }


      .aim-help {

        bottom: 45px;

        font-size: 7px;

      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#aimBoard"
    );

  const score1Text =
    container.querySelector(
      "#aimScore1"
    );

  const score2Text =
    container.querySelector(
      "#aimScore2"
    );

  const timeText =
    container.querySelector(
      "#aimTime"
    );

  const message =
    container.querySelector(
      "#aimMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let timeLeft = 30;

  let currentPlayer = 1;

  let target = null;

  let targetSpawnTime = 0;

  let lastTime =
    performance.now();

  let animationId = null;


  /* =====================================
     UPDATE SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      score2;

    timeText.textContent =
      Math.ceil(
        timeLeft
      );


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     CREATE TARGET
  ===================================== */

  function spawnTarget() {

    if (
      !running
    ) {

      return;

    }


    if (
      target
    ) {

      target.remove();

    }


    target =
      document.createElement(
        "div"
      );


    target.className =
      "aim-target";


    const marginX = 60;

    const topMargin = 100;

    const bottomMargin = 100;


    const x =
      marginX +
      Math.random() *
      (
        board.clientWidth -
        marginX * 2
      );


    const y =
      topMargin +
      Math.random() *
      (
        board.clientHeight -
        topMargin -
        bottomMargin
      );


    target.style.left =
      `${x}px`;

    target.style.top =
      `${y}px`;


    target.dataset.x =
      x;

    target.dataset.y =
      y;


    board.appendChild(
      target
    );


    targetSpawnTime =
      performance.now();

  }


  /* =====================================
     TARGET HIT
  ===================================== */

  function hitTarget(
    event
  ) {

    if (
      !running ||
      getPaused() ||
      !target
    ) {

      return;

    }


    /*
      Only count clicks directly
      on the target.
    */

    if (
      event.target !==
      target
    ) {

      return;

    }


    const x =
      Number(
        target.dataset.x
      );

    const y =
      Number(
        target.dataset.y
      );


    const reaction =
      performance.now() -
      targetSpawnTime;


    /*
      Faster hit =
      higher score.
    */

    let points = 10;


    if (
      reaction < 300
    ) {

      points = 30;

    }

    else if (
      reaction < 600
    ) {

      points = 20;

    }


    if (
      mode === 1 ||
      currentPlayer === 1
    ) {

      score1 +=
        points;

    } else {

      score2 +=
        points;

    }


    createHitEffect(
      x,
      y,
      points
    );


    target.remove();

    target = null;


    /*
      In 2-player mode,
      alternate after every hit.
    */

    if (
      mode === 2
    ) {

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    updateScore();


    setTimeout(
      () => {

        if (
          running
        ) {

          spawnTarget();

        }

      },
      120
    );

  }


  /* =====================================
     HIT EFFECT
  ===================================== */

  function createHitEffect(
    x,
    y,
    points
  ) {

    const ring =
      document.createElement(
        "div"
      );

    ring.className =
      "aim-hit";


    ring.style.left =
      `${x}px`;

    ring.style.top =
      `${y}px`;


    board.appendChild(
      ring
    );


    setTimeout(
      () => {

        ring.remove();

      },
      350
    );


    const popup =
      document.createElement(
        "div"
      );


    popup.className =
      "aim-popup";


    popup.textContent =
      `+${points}`;


    popup.style.left =
      `${x}px`;

    popup.style.top =
      `${y}px`;


    board.appendChild(
      popup
    );


    setTimeout(
      () => {

        popup.remove();

      },
      600
    );

  }


  /* =====================================
     BOARD CLICK
  ===================================== */

  board.addEventListener(
    "click",
    hitTarget
  );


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


    if (
      target
    ) {

      target.remove();

      target = null;

    }


    const finalScore =
      mode === 1

        ? score1

        : Math.max(
            score1,
            score2
          );


    message.textContent =
      "TIME UP";


    updateScore();


    setTimeout(
      () => {

        gameOver(
          finalScore
        );

      },
      600
    );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown() {

    /*
      Aim Challenge uses
      mouse/touch.

      No keyboard action
      required.
    */

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control() {

    /*
      Targets are tapped
      directly on screen.
    */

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
          1000,
        0.1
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


    timeLeft -=
      delta;


    if (
      timeLeft <= 0
    ) {

      timeLeft = 0;

      updateScore();

      finish();

      return;

    }


    /*
      If target stays alive too long,
      move it to a new location.
    */

    if (
      target &&
      performance.now() -
        targetSpawnTime >
        1800
    ) {

      spawnTarget();

    }


    /*
      If no target exists,
      create one.
    */

    if (
      !target
    ) {

      spawnTarget();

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


    if (
      target
    ) {

      target.remove();

    }


    board.removeEventListener(
      "click",
      hitTarget
    );

  }


  /* =====================================
     START
  ===================================== */

  updateScore();

  spawnTarget();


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