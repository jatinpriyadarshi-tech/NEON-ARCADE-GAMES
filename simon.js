/* =========================================
   NEON SIMON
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
    <div class="simon-game">

      <div class="simon-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="simonScore1">0</strong>
        </div>

        <div>
          <small>ROUND</small>
          <strong id="simonRound">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "BEST"}
          </small>
          <strong id="simonScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="simonBoard"
        class="simon-board"
      >

        <button
          class="simon-pad simon-cyan"
          data-pad="0"
        >
          1
        </button>

        <button
          class="simon-pad simon-pink"
          data-pad="1"
        >
          2
        </button>

        <button
          class="simon-pad simon-yellow"
          data-pad="2"
        >
          3
        </button>

        <button
          class="simon-pad simon-green"
          data-pad="3"
        >
          4
        </button>

      </div>


      <div
        id="simonMessage"
        class="simon-message"
      >
        WATCH THE SEQUENCE
      </div>


      <div class="simon-help">
        REMEMBER THE LIGHTS • THEN REPEAT
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .simon-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #161a2b,
          #050608 75%
        );
    }


    .simon-hud {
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
        1px solid #303648;

      border-radius: 8px;

      text-align: center;
    }


    .simon-hud div {
      min-width: 70px;
    }


    .simon-hud small {
      display: block;

      color: #596274;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .simon-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .simon-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      width: min(
        390px,
        85vw
      );

      aspect-ratio: 1;

      display: grid;

      grid-template-columns:
        repeat(2, 1fr);

      gap: 14px;

      padding: 14px;

      background:
        #080b11;

      border:
        1px solid #273342;

      border-radius: 50%;

      box-shadow:
        0 0 35px
        rgba(0,239,255,.08);
    }


    .simon-pad {
      border: 0;

      border-radius: 45%;

      cursor: pointer;

      color:
        rgba(255,255,255,.35);

      font-size: 20px;

      font-weight: 900;

      transition:
        transform .08s,
        filter .08s,
        box-shadow .08s;

      filter:
        brightness(.45);

      user-select: none;
    }


    .simon-pad:hover {
      filter:
        brightness(.7);
    }


    .simon-pad.active {
      filter:
        brightness(1.8);

      transform:
        scale(.96);
    }


    .simon-cyan {
      background:
        radial-gradient(
          circle at 40% 35%,
          #74ffff,
          #00a9bb 55%,
          #004d57
        );

      box-shadow:
        0 0 15px
        rgba(0,239,255,.3);
    }


    .simon-pink {
      background:
        radial-gradient(
          circle at 40% 35%,
          #ff91c2,
          #e30c6b 55%,
          #65052f
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.3);
    }


    .simon-yellow {
      background:
        radial-gradient(
          circle at 40% 35%,
          #ffffa0,
          #d6b800 55%,
          #655700
        );

      box-shadow:
        0 0 15px
        rgba(255,230,0,.3);
    }


    .simon-green {
      background:
        radial-gradient(
          circle at 40% 35%,
          #aaffc9,
          #13aa60 55%,
          #07562f
        );

      box-shadow:
        0 0 15px
        rgba(92,255,157,.3);
    }


    .simon-pad.correct {
      animation:
        simonCorrect .18s
        ease-out;
    }


    @keyframes simonCorrect {

      0% {
        transform: scale(1);
      }

      50% {
        transform: scale(.9);
      }

      100% {
        transform: scale(1);
      }

    }


    .simon-pad.wrong {
      filter:
        brightness(2);

      box-shadow:
        0 0 30px
        #ff147d;
    }


    .simon-message {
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


    .simon-help {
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

      .simon-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .simon-hud div {
        min-width: 55px;
      }


      .simon-hud strong {
        font-size: 14px;
      }


      .simon-board {
        gap: 9px;

        padding: 9px;
      }


      .simon-message {
        bottom: 85px;
      }


      .simon-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const pads = [
    ...container.querySelectorAll(
      ".simon-pad"
    )
  ];

  const score1Text =
    container.querySelector(
      "#simonScore1"
    );

  const score2Text =
    container.querySelector(
      "#simonScore2"
    );

  const roundText =
    container.querySelector(
      "#simonRound"
    );

  const message =
    container.querySelector(
      "#simonMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let sequence = [];

  let inputIndex = 0;

  let round = 1;

  let score1 = 0;

  let score2 = 0;

  let currentPlayer = 1;

  let showing = false;

  let gameFinished = false;

  let timers = [];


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

    roundText.textContent =
      round;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     WAIT
  ===================================== */

  function wait(ms) {

    return new Promise(
      resolve => {

        const timer =
          setTimeout(
            resolve,
            ms
          );

        timers.push(
          timer
        );

      }
    );

  }


  /* =====================================
     LIGHT PAD
  ===================================== */

  async function lightPad(
    index
  ) {

    if (
      !running
    ) {

      return;

    }


    const pad =
      pads[index];


    pad.classList.add(
      "active"
    );


    await wait(350);


    pad.classList.remove(
      "active"
    );


    await wait(120);

  }


  /* =====================================
     SHOW SEQUENCE
  ===================================== */

  async function showSequence() {

    if (
      !running ||
      getPaused()
    ) {

      return;

    }


    showing = true;


    message.textContent =
      "WATCH";


    /*
      Add one new step.
    */

    sequence.push(
      Math.floor(
        Math.random() *
        4
      )
    );


    await wait(400);


    for (
      const index of
      sequence
    ) {

      if (
        !running
      ) {

        return;

      }


      /*
        Pause-aware loop.
      */

      while (
        getPaused()
      ) {

        await wait(100);

      }


      await lightPad(
        index
      );

    }


    inputIndex = 0;

    showing = false;


    message.textContent =
      mode === 2
        ? `PLAYER ${currentPlayer} — YOUR TURN`
        : "YOUR TURN";

  }


  /* =====================================
     PAD CLICK
  ===================================== */

  function pressPad(
    index
  ) {

    if (
      !running ||
      showing ||
      gameFinished ||
      getPaused()
    ) {

      return;

    }


    const pad =
      pads[index];


    pad.classList.add(
      "active"
    );


    setTimeout(
      () => {

        pad.classList.remove(
          "active"
        );

      },
      120
    );


    /*
      Correct.
    */

    if (
      index ===
      sequence[inputIndex]
    ) {

      inputIndex++;


      pad.classList.add(
        "correct"
      );


      setTimeout(
        () => {

          pad.classList.remove(
            "correct"
          );

        },
        200
      );


      /*
        Complete sequence.
      */

      if (
        inputIndex ===
        sequence.length
      ) {

        const points =
          sequence.length *
          10;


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

        }


        updateScore();


        setTimeout(
          () => {

            nextRound();

          },
          450
        );

      }

      return;

    }


    /*
      Wrong.
    */

    pad.classList.add(
      "wrong"
    );


    setTimeout(
      () => {

        pad.classList.remove(
          "wrong"
        );

      },
      350
    );


    wrongAnswer();

  }


  /* =====================================
     WRONG ANSWER
  ===================================== */

  function wrongAnswer() {

    message.textContent =
      `PLAYER ${currentPlayer} FAILED`;


    /*
      Remove some score.
    */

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


    updateScore();


    if (
      mode === 2
    ) {

      /*
        In 2P, wrong player loses
        the round and turn changes.
      */

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;


      sequence = [];

      inputIndex = 0;


      round++;


      if (
        round > 10
      ) {

        finish();

        return;

      }


      setTimeout(
        () => {

          if (
            running
          ) {

            showSequence();

          }

        },
        700
      );


      return;

    }


    /*
      1P ends on mistake.
    */

    setTimeout(
      () => {

        finish();

      },
      700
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


    /*
      Max rounds.
    */

    const maxRounds =
      mode === 1
        ? 12
        : 10;


    if (
      round >
      maxRounds
    ) {

      finish();

      return;

    }


    if (
      mode === 2
    ) {

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    inputIndex = 0;


    updateScore();


    setTimeout(
      () => {

        showSequence();

      },
      500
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

    gameFinished = true;

    showing = false;


    message.textContent =
      "GAME OVER";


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
      900
    );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    if (
      event.key >= "1" &&
      event.key <= "4"
    ) {

      pressPad(
        Number(
          event.key
        ) - 1
      );

    }


    if (
      event.code ===
      "ArrowUp"
    ) {

      pressPad(0);

    }


    if (
      event.code ===
      "ArrowRight"
    ) {

      pressPad(1);

    }


    if (
      event.code ===
      "ArrowDown"
    ) {

      pressPad(2);

    }


    if (
      event.code ===
      "ArrowLeft"
    ) {

      pressPad(3);

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      The pads themselves are
      touch friendly.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Sequence playback waits
      while the main game is paused.
    */

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;

    gameFinished = true;


    timers.forEach(
      timer => {

        clearTimeout(
          timer
        );

      }
    );


    timers = [];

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

        showSequence();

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