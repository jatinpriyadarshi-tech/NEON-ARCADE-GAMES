/* =========================================
   NEON ARCHERY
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
    <div class="archery-game">

      <div class="archery-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="archeryScore1">0</strong>
        </div>

        <div>
          <small>ARROWS</small>
          <strong id="arrowsLeft">10</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "BEST"}
          </small>
          <strong id="archeryScore2">
            0
          </strong>
        </div>

      </div>


      <div
        id="archeryBoard"
        class="archery-board"
      >

        <div class="archery-bg-grid"></div>

        <div
          id="target"
          class="target"
        >

          <div class="target-ring ring-1"></div>
          <div class="target-ring ring-2"></div>
          <div class="target-ring ring-3"></div>
          <div class="target-ring ring-4"></div>

          <div class="target-center"></div>

        </div>


        <div
          id="bow"
          class="bow"
        >
          )
        <div class="bow-string"></div>
        </div>


        <div
          id="aim"
          class="aim"
        >
          <div class="aim-dot"></div>
        </div>


        <div
          id="arrow"
          class="arrow"
        >
          <span></span>
        </div>


        <div
          id="hitText"
          class="hit-text"
        >
          +10
        </div>

      </div>


      <div class="archery-help">

        MOVE AIM:
        <span>W A S D</span>

        <b>•</b>

        SHOOT:
        <span>SPACE</span>

      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .archery-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 45%,
          #1d1622,
          #050608 72%
        );
    }


    .archery-hud {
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
        1px solid #332b38;

      border-radius: 8px;

      text-align: center;
    }


    .archery-hud div {
      min-width: 70px;
    }


    .archery-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .archery-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 17px;
    }


    .archery-board {
      position: absolute;

      inset: 0;

      overflow: hidden;
    }


    .archery-bg-grid {
      position: absolute;

      inset: 0;

      background:
        linear-gradient(
          rgba(255,255,255,.025)
          1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(255,255,255,.025)
          1px,
          transparent 1px
        );

      background-size:
        45px 45px;

      transform:
        perspective(300px)
        rotateX(35deg)
        scale(1.4);

      transform-origin:
        bottom center;

      opacity: .6;
    }


    .target {
      width: 155px;
      height: 155px;

      position: absolute;

      left: 70%;
      top: 43%;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      background: #eee;

      box-shadow:
        0 0 20px
        rgba(255,255,255,.08);

      transition:
        left .05s linear,
        top .05s linear;
    }


    .target-ring {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      border:
        2px solid
        rgba(0,0,0,.3);
    }


    .ring-1 {
      width: 120px;
      height: 120px;

      background: #17171b;
    }


    .ring-2 {
      width: 90px;
      height: 90px;

      background: #ff147d;
    }


    .ring-3 {
      width: 60px;
      height: 60px;

      background: #eee;
    }


    .ring-4 {
      width: 36px;
      height: 36px;

      background: #ff147d;
    }


    .target-center {
      width: 17px;
      height: 17px;

      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      background: #ffe600;

      box-shadow:
        0 0 12px
        #ffe600;
    }


    .bow {
      width: 100px;
      height: 170px;

      position: absolute;

      left: 12%;
      bottom: 25%;

      color: #00efff;

      font-size: 150px;

      line-height: 150px;

      transform:
        rotate(180deg);

      filter:
        drop-shadow(
          0 0 10px
          rgba(0,239,255,.4)
        );

      z-index: 15;
    }


    .bow-string {
      position: absolute;

      width: 2px;
      height: 155px;

      left: 45px;
      top: 7px;

      background: #fff;

      box-shadow:
        0 0 5px
        rgba(255,255,255,.5);

      transform:
        rotate(-2deg);
    }


    .aim {
      width: 28px;
      height: 28px;

      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      z-index: 25;

      pointer-events: none;
    }


    .aim::before,
    .aim::after {

      content: "";

      position: absolute;

      background:
        rgba(0,239,255,.8);

    }


    .aim::before {

      width: 28px;
      height: 1px;

      top: 13px;
      left: 0;

    }


    .aim::after {

      width: 1px;
      height: 28px;

      left: 13px;
      top: 0;

    }


    .aim-dot {

      width: 5px;
      height: 5px;

      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      border-radius: 50%;

      background:
        #00efff;

      box-shadow:
        0 0 10px
        #00efff;

    }


    .arrow {

      width: 180px;
      height: 4px;

      position: absolute;

      left: 13%;
      bottom: 50%;

      transform-origin:
        left center;

      transform:
        rotate(-4deg);

      z-index: 20;

      transition:
        opacity .15s;
    }


    .arrow span {

      display: block;

      width: 100%;
      height: 3px;

      background:
        linear-gradient(
          90deg,
          #ffe600,
          white
        );

      box-shadow:
        0 0 8px
        #ffe600;

    }


    .arrow::after {

      content: "";

      position: absolute;

      right: -7px;
      top: -4px;

      border-left:
        10px solid
        white;

      border-top:
        5px solid
        transparent;

      border-bottom:
        5px solid
        transparent;

    }


    .arrow.hidden-arrow {

      opacity: 0;

    }


    .hit-text {

      position: absolute;

      z-index: 40;

      color: #ffe600;

      font-size: 28px;

      font-weight: 900;

      pointer-events: none;

      opacity: 0;

      text-shadow:
        0 0 15px
        #ffe600;

    }


    .hit-text.show {

      animation:
        hitScore .7s
        ease-out forwards;

    }


    @keyframes hitScore {

      0% {
        opacity: 1;
        transform:
          translateY(0)
          scale(.7);
      }

      100% {
        opacity: 0;
        transform:
          translateY(-45px)
          scale(1.2);
      }

    }


    .archery-help {

      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 30;

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .archery-help span {

      color: #777;

    }


    .archery-help b {

      margin: 0 10px;

      color: #333;

    }


    @media(max-width:600px) {

      .archery-hud {

        gap: 10px;

        padding: 8px 10px;

      }


      .archery-hud div {

        min-width: 55px;

      }


      .archery-hud strong {

        font-size: 14px;

      }


      .target {

        width: 125px;

        height: 125px;

      }


      .ring-1 {

        width: 96px;
        height: 96px;

      }


      .ring-2 {

        width: 72px;
        height: 72px;

      }


      .ring-3 {

        width: 48px;
        height: 48px;

      }


      .ring-4 {

        width: 29px;
        height: 29px;

      }


      .archery-help {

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
      "#archeryBoard"
    );

  const target =
    container.querySelector(
      "#target"
    );

  const aim =
    container.querySelector(
      "#aim"
    );

  const arrow =
    container.querySelector(
      "#arrow"
    );

  const hitText =
    container.querySelector(
      "#hitText"
    );

  const score1Text =
    container.querySelector(
      "#archeryScore1"
    );

  const score2Text =
    container.querySelector(
      "#archeryScore2"
    );

  const arrowsText =
    container.querySelector(
      "#arrowsLeft"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let arrows = 10;

  let currentPlayer = 1;

  let aimX =
    board.clientWidth * .5;

  let aimY =
    board.clientHeight * .5;

  let targetX =
    board.clientWidth * .7;

  let targetY =
    board.clientHeight * .43;

  let targetVX = 1.8;

  let targetVY = 1.2;

  let keys = {};

  let animationId = null;

  let lastTime =
    performance.now();

  let shotCooldown = 0;


  /* =====================================
     POSITION
  ===================================== */

  function updateAim() {

    aimX =
      Math.max(
        25,
        Math.min(
          board.clientWidth - 25,
          aimX
        )
      );


    aimY =
      Math.max(
        90,
        Math.min(
          board.clientHeight - 80,
          aimY
        )
      );


    aim.style.left =
      `${aimX}px`;

    aim.style.top =
      `${aimY}px`;


    const bowX =
      board.clientWidth *
      .12 +
      45;

    const bowY =
      board.clientHeight *
      .75;


    const angle =
      Math.atan2(
        aimY - bowY,
        aimX - bowX
      );


    arrow.style.left =
      `${bowX}px`;

    arrow.style.top =
      `${bowY}px`;

    arrow.style.transform =
      `rotate(${angle}rad)`;

  }


  updateAim();


  /* =====================================
     TARGET POSITION
  ===================================== */

  function updateTarget() {

    const radius = 80;


    if (
      targetX <
      radius
    ) {

      targetVX =
        Math.abs(
          targetVX
        );

    }


    if (
      targetX >
      board.clientWidth -
      radius
    ) {

      targetVX =
        -Math.abs(
          targetVX
        );

    }


    if (
      targetY <
      120
    ) {

      targetVY =
        Math.abs(
          targetVY
        );

    }


    if (
      targetY >
      board.clientHeight -
      140
    ) {

      targetVY =
        -Math.abs(
          targetVY
        );

    }


    targetX +=
      targetVX;

    targetY +=
      targetVY;


    target.style.left =
      `${targetX}px`;

    target.style.top =
      `${targetY}px`;

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      score2;

    arrowsText.textContent =
      arrows;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     DISTANCE
  ===================================== */

  function distance(
    x1,
    y1,
    x2,
    y2
  ) {

    return Math.sqrt(
      Math.pow(
        x1 - x2,
        2
      ) +
      Math.pow(
        y1 - y2,
        2
      )
    );

  }


  /* =====================================
     SHOOT
  ===================================== */

  function shoot() {

    if (
      !running ||
      getPaused() ||
      shotCooldown > 0 ||
      arrows <= 0
    ) {

      return;

    }


    shotCooldown =
      25;


    arrows--;


    const targetDistance =
      distance(
        aimX,
        aimY,
        targetX,
        targetY
      );


    let points = 0;


    if (
      targetDistance <= 18
    ) {

      points = 50;

    }

    else if (
      targetDistance <= 30
    ) {

      points = 30;

    }

    else if (
      targetDistance <= 45
    ) {

      points = 20;

    }

    else if (
      targetDistance <= 60
    ) {

      points = 10;

    }


    if (
      points > 0
    ) {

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


      showHitScore(
        points
      );


      /*
        Move target after
        successful hit.
      */

      targetVX *=
        1.04;

      targetVY *=
        1.04;

    }


    updateScore();


    if (
      arrows <= 0
    ) {

      finish();

    }

  }


  /* =====================================
     HIT SCORE UI
  ===================================== */

  function showHitScore(
    points
  ) {

    hitText.textContent =
      `+${points}`;


    hitText.style.left =
      `${aimX}px`;

    hitText.style.top =
      `${aimY}px`;


    hitText.classList.remove(
      "show"
    );


    void hitText.offsetWidth;


    hitText.classList.add(
      "show"
    );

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
      500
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

      shoot();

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

      aimX -= 35;

    }


    if (
      action ===
      "right"
    ) {

      aimX += 35;

    }


    if (
      action ===
      "action"
    ) {

      shoot();

    }


    updateAim();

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


    shotCooldown =
      Math.max(
        0,
        shotCooldown - delta
      );


    /* AIM */

    if (
      keys["w"]
    ) {

      aimY -=
        5 * delta;

    }


    if (
      keys["s"]
    ) {

      aimY +=
        5 * delta;

    }


    if (
      keys["a"]
    ) {

      aimX -=
        5 * delta;

    }


    if (
      keys["d"]
    ) {

      aimX +=
        5 * delta;

    }


    updateAim();


    /* TARGET */

    updateTarget();


    /*
      2 Player mode:
      player switches after
      every shot.
    */

    if (
      mode === 2 &&
      arrows < 10 &&
      arrows % 2 === 0
    ) {

      currentPlayer = 2;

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