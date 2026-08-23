/* =========================================
   NEON REFLEX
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
    <div class="reflex-game">

      <div class="reflex-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="reflexScore1">0</strong>
        </div>

        <div>
          <small>ROUND</small>
          <strong id="reflexRound">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "BEST"}
          </small>

          <strong id="reflexScore2">
            ${mode === 2 ? "0" : "--"}
          </strong>
        </div>

      </div>


      <div
        id="reflexBoard"
        class="reflex-board"
      >

        <div
          id="reflexTarget"
          class="reflex-target"
        >
          TAP
        </div>

      </div>


      <div
        id="reflexMessage"
        class="reflex-message"
      >
        WAIT FOR THE TARGET
      </div>


      <div class="reflex-help">
        HIT THE TARGET AS FAST AS POSSIBLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .reflex-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #151a2b,
          #050608 75%
        );
    }


    .reflex-hud {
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


    .reflex-hud div {
      min-width: 70px;
    }


    .reflex-hud small {
      display: block;

      color: #59697a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .reflex-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .reflex-board {
      position: absolute;

      inset: 0;

      overflow: hidden;
    }


    .reflex-board::before {
      content: "";

      position: absolute;

      inset: 80px 25px 90px;

      border:
        1px solid
        rgba(0,239,255,.08);

      border-radius: 12px;

      background:
        linear-gradient(
          90deg,
          transparent 49.8%,
          rgba(0,239,255,.04) 50%,
          transparent 50.2%
        ),

        linear-gradient(
          transparent 49.8%,
          rgba(255,20,125,.04) 50%,
          transparent 50.2%
        );
    }


    .reflex-target {
      width: 85px;
      height: 85px;

      position: absolute;

      display: flex;

      align-items: center;
      justify-content: center;

      border-radius: 50%;

      cursor: pointer;

      user-select: none;

      color: #050608;

      background:
        radial-gradient(
          circle at 35% 30%,
          #ffffff,
          #5cff9d 20%,
          #08b86b 55%,
          #034d30
        );

      box-shadow:
        0 0 30px
        rgba(92,255,157,.65);

      font-size: 10px;

      font-weight: 900;

      letter-spacing: 2px;

      transform:
        translate(-50%, -50%)
        scale(.8);

      opacity: 0;

      pointer-events: none;

      transition:
        transform .1s,
        opacity .1s;
    }


    .reflex-target.active {
      opacity: 1;

      pointer-events: auto;

      transform:
        translate(-50%, -50%)
        scale(1);

      animation:
        reflexPulse .6s
        ease-in-out
        infinite alternate;
    }


    @keyframes reflexPulse {

      from {
        box-shadow:
          0 0 18px
          rgba(92,255,157,.5);
      }

      to {
        box-shadow:
          0 0 40px
          rgba(92,255,157,.9);
      }

    }


    .reflex-target.hit {
      background:
        radial-gradient(
          circle,
          #fff,
          #00efff,
          #005c68
        );

      box-shadow:
        0 0 40px
        rgba(0,239,255,.8);

      transform:
        translate(-50%, -50%)
        scale(1.25);
    }


    .reflex-target.miss {
      background:
        radial-gradient(
          circle,
          #fff,
          #ff147d,
          #64052f
        );

      box-shadow:
        0 0 40px
        rgba(255,20,125,.8);
    }


    .reflex-popup {
      position: absolute;

      z-index: 50;

      color: #5cff9d;

      font-size: 20px;

      font-weight: 900;

      pointer-events: none;

      animation:
        reflexPopup .55s
        ease-out forwards;
    }


    @keyframes reflexPopup {

      from {
        opacity: 1;

        transform:
          translate(-50%, -50%)
          scale(1);
      }

      to {
        opacity: 0;

        transform:
          translate(-50%, -90%)
          scale(1.2);
      }

    }


    .reflex-message {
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


    .reflex-help {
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

      .reflex-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .reflex-hud div {
        min-width: 55px;
      }


      .reflex-hud strong {
        font-size: 14px;
      }


      .reflex-target {
        width: 70px;
        height: 70px;
      }


      .reflex-message {
        bottom: 85px;
      }


      .reflex-help {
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
      "#reflexBoard"
    );

  const target =
    container.querySelector(
      "#reflexTarget"
    );

  const score1Text =
    container.querySelector(
      "#reflexScore1"
    );

  const score2Text =
    container.querySelector(
      "#reflexScore2"
    );

  const roundText =
    container.querySelector(
      "#reflexRound"
    );

  const message =
    container.querySelector(
      "#reflexMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let active = false;

  let round = 1;

  let score1 = 0;

  let score2 = 0;

  let currentPlayer = 1;

  let startTime = 0;

  let spawnTimer = null;

  let roundTimer = null;

  let targetX = 0;

  let targetY = 0;

  let targetVisibleSince = 0;


  const maxRounds =
    mode === 2
      ? 10
      : 15;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : "--";

    roundText.textContent =
      round;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     RANDOM POSITION
  ===================================== */

  function randomPosition() {

    const width =
      board.clientWidth;

    const height =
      board.clientHeight;


    const paddingX =
      Math.min(
        100,
        width * .18
      );


    const paddingTop = 100;

    const paddingBottom = 120;


    targetX =
      paddingX +
      Math.random() *
      Math.max(
        50,
        width -
        paddingX * 2
      );


    targetY =
      paddingTop +
      Math.random() *
      Math.max(
        50,
        height -
        paddingTop -
        paddingBottom
      );


    target.style.left =
      `${targetX}px`;

    target.style.top =
      `${targetY}px`;

  }


  /* =====================================
     SHOW TARGET
  ===================================== */

  function showTarget() {

    if (
      !running
    ) {

      return;

    }


    active = true;


    randomPosition();


    target.classList.remove(
      "hit",
      "miss"
    );


    target.classList.add(
      "active"
    );


    targetVisibleSince =
      performance.now();


    startTime =
      performance.now();


    message.textContent =
      mode === 2
        ? `PLAYER ${currentPlayer} — HIT`
        : "HIT THE TARGET";


    /*
      Target disappears automatically
      after a short time.
    */

    const visibleTime =
      Math.max(
        550,
        1300 -
        (
          round * 35
        )
      );


    spawnTimer =
      setTimeout(
        () => {

          if (
            active
          ) {

            missTarget();

          }

        },
        visibleTime
      );

  }


  /* =====================================
     HIT
  ===================================== */

  function hitTarget() {

    if (
      !running ||
      !active ||
      getPaused()
    ) {

      return;

    }


    active = false;


    if (
      spawnTimer
    ) {

      clearTimeout(
        spawnTimer
      );

    }


    const reaction =
      Math.round(
        performance.now() -
        targetVisibleSince
      );


    /*
      Faster = more points.
    */

    const points =
      Math.max(
        10,
        120 -
        Math.floor(
          reaction / 8
        )
      );


    if (
      currentPlayer === 1
    ) {

      score1 +=
        points;

    } else {

      score2 +=
        points;

    }


    target.classList.remove(
      "active"
    );

    target.classList.add(
      "hit"
    );


    createPopup(
      `+${points}`
    );


    message.textContent =
      `${reaction} MS • +${points}`;


    updateScore();


    /*
      Change player in 2P.
    */

    if (
      mode === 2
    ) {

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    roundTimer =
      setTimeout(
        nextRound,
        450
      );

  }


  /* =====================================
     MISS
  ===================================== */

  function missTarget() {

    if (
      !running ||
      !active
    ) {

      return;

    }


    active = false;


    if (
      currentPlayer === 1
    ) {

      score1 =
        Math.max(
          0,
          score1 - 20
        );

    } else {

      score2 =
        Math.max(
          0,
          score2 - 20
        );

    }


    target.classList.remove(
      "active"
    );

    target.classList.add(
      "miss"
    );


    message.textContent =
      `PLAYER ${currentPlayer} MISSED`;


    updateScore();


    if (
      mode === 2
    ) {

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    roundTimer =
      setTimeout(
        nextRound,
        500
      );

  }


  /* =====================================
     NEXT ROUND
  ===================================== */

  function nextRound() {

    if (
      !running
    ) {

      return;

    }


    round++;


    if (
      round >
      maxRounds
    ) {

      finish();

      return;

    }


    updateScore();


    showTarget();

  }


  /* =====================================
     POPUP
  ===================================== */

  function createPopup(
    text
  ) {

    const popup =
      document.createElement(
        "div"
      );


    popup.className =
      "reflex-popup";


    popup.textContent =
      text;


    popup.style.left =
      `${targetX}px`;

    popup.style.top =
      `${targetY}px`;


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
     FINISH
  ===================================== */

  function finish() {

    if (
      !running
    ) {

      return;

    }


    running = false;

    active = false;


    if (
      spawnTimer
    ) {

      clearTimeout(
        spawnTimer
      );

    }


    if (
      roundTimer
    ) {

      clearTimeout(
        roundTimer
      );

    }


    target.classList.remove(
      "active"
    );


    message.textContent =
      "REFLEX TEST COMPLETE";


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
      800
    );

  }


  /* =====================================
     CLICK
  ===================================== */

  target.addEventListener(
    "click",
    event => {

      event.stopPropagation();

      hitTarget();

    }
  );


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    if (
      event.code ===
      "Space" ||
      event.code ===
      "Enter"
    ) {

      event.preventDefault();

      hitTarget();

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Target itself is touch friendly.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Main game handles pause.
    */

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;

    active = false;


    if (
      spawnTimer
    ) {

      clearTimeout(
        spawnTimer
      );

    }


    if (
      roundTimer
    ) {

      clearTimeout(
        roundTimer
      );

    }

  }


  /* =====================================
     START
  ===================================== */

  updateScore();


  setTimeout(
    () => {

      if (
        running
      ) {

        showTarget();

      }

    },
    500
  );


  return {

    keydown,

    control,

    pause,

    destroy

  };

}