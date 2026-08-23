/* =========================================
   NEON WHACK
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
    <div class="whack-game">

      <div class="whack-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="whackScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="whackTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "HITS"}
          </small>
          <strong id="whackScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="whackBoard"
        class="whack-board"
      >

        <div class="whack-holes">

          ${Array.from(
            { length: 9 },
            (_, i) => `
              <button
                class="whack-hole"
                data-hole="${i}"
              >
                <span class="whack-target"></span>
              </button>
            `
          ).join("")}

        </div>

      </div>


      <div
        id="whackMessage"
        class="whack-message"
      >
        HIT THE TARGETS
      </div>


      <div class="whack-help">
        CLICK / TAP THE TARGET
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .whack-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #151a29,
          #050608 75%
        );
    }


    .whack-hud {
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
        rgba(5,5,8,.92);

      border:
        1px solid #293747;

      border-radius: 8px;

      text-align: center;
    }


    .whack-hud div {
      min-width: 70px;
    }


    .whack-hud small {
      display: block;

      color: #59697a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .whack-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 17px;
    }


    .whack-board {
      position: absolute;

      inset: 0;

      display: flex;

      align-items: center;
      justify-content: center;

      padding:
        80px 20px 100px;
    }


    .whack-holes {
      width: min(
        420px,
        90vw
      );

      display: grid;

      grid-template-columns:
        repeat(3, 1fr);

      gap: 18px;
    }


    .whack-hole {
      width: 100%;

      aspect-ratio: 1;

      position: relative;

      border: 0;

      border-radius: 50%;

      cursor: pointer;

      background:
        radial-gradient(
          ellipse at center,
          #030405 0 45%,
          #101722 48%,
          #202938 70%,
          #080b10 72%
        );

      box-shadow:
        inset 0 8px 18px
        rgba(0,0,0,.8),

        0 0 10px
        rgba(0,239,255,.05);
    }


    .whack-hole:hover {
      box-shadow:
        inset 0 8px 18px
        rgba(0,0,0,.8),

        0 0 15px
        rgba(0,239,255,.15);
    }


    .whack-target {
      width: 58%;
      height: 58%;

      position: absolute;

      left: 21%;
      top: 21%;

      border-radius: 50%;

      transform:
        translateY(45px)
        scale(.5);

      opacity: 0;

      pointer-events: none;

      background:
        radial-gradient(
          circle at 35% 30%,
          #fff,
          #ffe600 18%,
          #ff147d 42%,
          #73083c 70%
        );

      border:
        2px solid
        rgba(255,255,255,.5);

      box-shadow:
        0 0 20px
        rgba(255,20,125,.7);

      transition:
        .12s;
    }


    .whack-hole.active
    .whack-target {

      transform:
        translateY(0)
        scale(1);

      opacity: 1;

      pointer-events: auto;

    }


    .whack-hole.hit
    .whack-target {

      transform:
        translateY(0)
        scale(.7);

      opacity: .3;

    }


    .whack-popup {

      position: absolute;

      color: #5cff9d;

      font-size: 20px;

      font-weight: 900;

      pointer-events: none;

      z-index: 50;

      animation:
        whackPopup .5s
        ease-out forwards;

    }


    @keyframes whackPopup {

      from {
        opacity: 1;

        transform:
          translateY(0)
          scale(1);
      }

      to {
        opacity: 0;

        transform:
          translateY(-45px)
          scale(1.2);
      }

    }


    .whack-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 40;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .whack-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 40;

      color: #414752;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    @media(max-width:600px) {

      .whack-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .whack-hud div {
        min-width: 55px;
      }


      .whack-hud strong {
        font-size: 14px;
      }


      .whack-holes {
        gap: 10px;
      }


      .whack-message {
        bottom: 85px;
      }


      .whack-help {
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
      "#whackBoard"
    );

  const holes = [
    ...container.querySelectorAll(
      ".whack-hole"
    )
  ];

  const score1Text =
    container.querySelector(
      "#whackScore1"
    );

  const score2Text =
    container.querySelector(
      "#whackScore2"
    );

  const timeText =
    container.querySelector(
      "#whackTime"
    );

  const message =
    container.querySelector(
      "#whackMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let timeLeft = 30;

  let activeHole = -1;

  let currentPlayer = 1;

  let lastTime =
    performance.now();

  let spawnTimer = 0;

  let animationId = null;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : score1;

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
     SHOW TARGET
  ===================================== */

  function showTarget() {

    holes.forEach(
      hole => {

        hole.classList.remove(
          "active"
        );

        hole.classList.remove(
          "hit"
        );

      }
    );


    let next =
      Math.floor(
        Math.random() *
        holes.length
      );


    /*
      Don't immediately use
      the same hole.
    */

    if (
      holes.length > 1 &&
      next === activeHole
    ) {

      next =
        (
          next + 1
        ) %
        holes.length;

    }


    activeHole =
      next;


    holes[
      activeHole
    ].classList.add(
      "active"
    );

  }


  /* =====================================
     HIT TARGET
  ===================================== */

  function hitTarget(
    index,
    event
  ) {

    if (
      !running ||
      getPaused() ||
      index !== activeHole
    ) {

      return;

    }


    const hole =
      holes[index];


    if (
      !hole.classList.contains(
        "active"
      )
    ) {

      return;

    }


    hole.classList.add(
      "hit"
    );


    hole.classList.remove(
      "active"
    );


    /*
      Points depend on
      target timing.
    */

    let points = 10;


    if (
      spawnTimer < 300
    ) {

      points = 20;

    }


    if (
      mode === 1
    ) {

      score1 +=
        points;

    } else {

      if (
        currentPlayer === 1
      ) {

        score1 +=
          points;

      } else {

        score2 +=
          points;

      }


      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    createPopup(
      hole,
      points
    );


    updateScore();


    activeHole =
      -1;


    spawnTimer = 0;

  }


  /* =====================================
     POPUP
  ===================================== */

  function createPopup(
    hole,
    points
  ) {

    const popup =
      document.createElement(
        "div"
      );


    popup.className =
      "whack-popup";


    popup.textContent =
      `+${points}`;


    const rect =
      hole.getBoundingClientRect();

    const boardRect =
      board.getBoundingClientRect();


    popup.style.left =
      `${
        rect.left -
        boardRect.left +
        rect.width / 2
      }px`;


    popup.style.top =
      `${
        rect.top -
        boardRect.top +
        rect.height / 2
      }px`;


    board.appendChild(
      popup
    );


    setTimeout(
      () => {

        popup.remove();

      },
      550
    );

  }


  /* =====================================
     CLICK EVENTS
  ===================================== */

  holes.forEach(
    (hole, index) => {

      hole.addEventListener(
        "click",
        event => {

          hitTarget(
            index,
            event
          );

        }
      );

    }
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


    holes.forEach(
      hole => {

        hole.classList.remove(
          "active"
        );

      }
    );


    message.textContent =
      "TIME UP";


    const finalScore =
      mode === 1

        ? score1

        : Math.max(
            score1,
            score2
          );


    updateScore();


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

    /*
      Optional keyboard support:
      number keys 1-9 select holes.
    */

    const key =
      Number(
        event.key
      );


    if (
      key >= 1 &&
      key <= 9
    ) {

      hitTarget(
        key - 1
      );

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Direct tapping is used
      on mobile.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    lastTime =
      performance.now();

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
      time -
      lastTime;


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
      delta /
      1000;


    if (
      timeLeft <= 0
    ) {

      timeLeft = 0;

      updateScore();

      finish();

      return;

    }


    spawnTimer +=
      delta;


    /*
      Target becomes faster
      as time goes down.
    */

    const targetTime =
      Math.max(
        350,
        950 -
        (
          30 -
          timeLeft
        ) *
        18
      );


    if (
      activeHole === -1 ||
      spawnTimer >=
        targetTime
    ) {

      showTarget();

      spawnTimer = 0;

    }


    updateScore();


    animationId =
      requestAnimationFrame(
        loop
      );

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

  updateScore();

  showTarget();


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