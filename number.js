/* =========================================
   NEON NUMBER GUESS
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
    <div class="number-game">

      <div class="number-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="numberScore1">0</strong>
        </div>

        <div>
          <small>ROUND</small>
          <strong id="numberRound">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "ATTEMPTS"}
          </small>
          <strong id="numberScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="numberBoard"
        class="number-board"
      >

        <div class="number-label">
          GUESS THE NUMBER
        </div>

        <div
          id="numberRange"
          class="number-range"
        >
          1 — 100
        </div>

        <div
          id="numberHint"
          class="number-hint"
        >
          ENTER A NUMBER
        </div>

        <div class="number-input-row">

          <input
            id="numberInput"
            class="number-input"
            type="number"
            min="1"
            max="100"
            placeholder="?"
            autocomplete="off"
          />

          <button
            id="numberGuess"
            class="number-button"
          >
            GUESS
          </button>

        </div>

      </div>


      <div
        id="numberMessage"
        class="number-message"
      >
        FIND THE SECRET NUMBER
      </div>


      <div class="number-help">
        1–100 • HIGHER / LOWER
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .number-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #17172c,
          #050608 75%
        );
    }


    .number-hud {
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
        1px solid #302e43;

      border-radius: 8px;

      text-align: center;
    }


    .number-hud div {
      min-width: 70px;
    }


    .number-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .number-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .number-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      width: min(
        600px,
        88%
      );

      padding:
        50px 30px;

      text-align: center;

      background:
        rgba(7,10,17,.8);

      border:
        1px solid #293342;

      border-radius: 14px;

      box-shadow:
        0 0 40px
        rgba(0,239,255,.05);
    }


    .number-label {
      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .number-range {
      margin-top: 18px;

      color: #00efff;

      font-size: 32px;

      font-weight: 900;

      letter-spacing: 4px;

      text-shadow:
        0 0 20px
        rgba(0,239,255,.35);
    }


    .number-hint {
      min-height: 25px;

      margin-top: 14px;

      color: #8b92a0;

      font-size: 11px;

      letter-spacing: 1px;
    }


    .number-input-row {
      display: flex;

      justify-content: center;

      gap: 10px;

      margin-top: 25px;
    }


    .number-input {
      width: 150px;

      padding:
        13px 15px;

      outline: none;

      border:
        1px solid #354357;

      border-radius: 8px;

      background:
        #080c13;

      color: #fff;

      font-size: 18px;

      text-align: center;
    }


    .number-input:focus {
      border-color:
        #00efff;

      box-shadow:
        0 0 15px
        rgba(0,239,255,.15);
    }


    .number-button {
      padding:
        0 22px;

      border:
        1px solid #00efff;

      border-radius: 8px;

      background:
        #07141a;

      color: #00efff;

      font-weight: 900;

      letter-spacing: 1px;

      cursor: pointer;

      transition:
        .15s;
    }


    .number-button:hover {
      background:
        #00efff;

      color:
        #050608;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.3);
    }


    .number-button:disabled {
      opacity: .4;

      cursor:
        not-allowed;
    }


    .number-input.correct {
      border-color:
        #5cff9d;

      box-shadow:
        0 0 20px
        rgba(92,255,157,.25);
    }


    .number-input.wrong {
      border-color:
        #ff147d;

      box-shadow:
        0 0 20px
        rgba(255,20,125,.25);
    }


    .number-message {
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


    .number-help {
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

      .number-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .number-hud div {
        min-width: 55px;
      }


      .number-hud strong {
        font-size: 14px;
      }


      .number-board {
        padding:
          40px 15px;
      }


      .number-input-row {
        flex-direction:
          column;

        align-items:
          center;
      }


      .number-button {
        height: 45px;
      }


      .number-message {
        bottom: 85px;
      }


      .number-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const input =
    container.querySelector(
      "#numberInput"
    );

  const guessButton =
    container.querySelector(
      "#numberGuess"
    );

  const hint =
    container.querySelector(
      "#numberHint"
    );

  const range =
    container.querySelector(
      "#numberRange"
    );

  const message =
    container.querySelector(
      "#numberMessage"
    );

  const score1Text =
    container.querySelector(
      "#numberScore1"
    );

  const score2Text =
    container.querySelector(
      "#numberScore2"
    );

  const roundText =
    container.querySelector(
      "#numberRound"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let secret = 0;

  let low = 1;

  let high = 100;

  let attempts = 0;

  let round = 1;

  let score1 = 0;

  let score2 = 0;

  let currentPlayer = 1;

  const maxRounds =
    mode === 2
      ? 8
      : 10;


  /* =====================================
     NEW NUMBER
  ===================================== */

  function newNumber() {

    low = 1;

    high = 100;

    attempts = 0;


    secret =
      Math.floor(
        Math.random() *
        100
      ) + 1;


    range.textContent =
      "1 — 100";

    hint.textContent =
      "ENTER A NUMBER";

    input.value =
      "";

    input.classList.remove(
      "correct",
      "wrong"
    );

    input.disabled =
      false;

    guessButton.disabled =
      false;

    message.textContent =
      mode === 2
        ? `PLAYER ${currentPlayer} — GUESS`
        : "FIND THE SECRET NUMBER";


    input.focus();

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : attempts;

    roundText.textContent =
      round;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     GUESS
  ===================================== */

  function makeGuess() {

    if (
      !running ||
      getPaused() ||
      input.disabled
    ) {

      return;

    }


    const value =
      Number(
        input.value
      );


    if (
      !Number.isInteger(
        value
      ) ||
      value < 1 ||
      value > 100
    ) {

      hint.textContent =
        "ENTER 1 — 100";

      return;

    }


    attempts++;


    /*
      Correct.
    */

    if (
      value === secret
    ) {

      input.classList.add(
        "correct"
      );

      input.classList.remove(
        "wrong"
      );


      const points =
        Math.max(
          20,
          120 -
          (
            attempts *
            10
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


      hint.textContent =
        `SECRET NUMBER: ${secret}`;


      message.textContent =
        `PLAYER ${currentPlayer} +${points}`;


      input.disabled =
        true;

      guessButton.disabled =
        true;


      updateScore();


      setTimeout(
        nextRound,
        850
      );


      return;

    }


    /*
      Wrong guess.
    */

    input.classList.remove(
      "correct"
    );

    input.classList.add(
      "wrong"
    );


    if (
      value < secret
    ) {

      low =
        Math.max(
          low,
          value + 1
        );

      hint.textContent =
        "HIGHER ↑";

    } else {

      high =
        Math.min(
          high,
          value - 1
        );

      hint.textContent =
        "LOWER ↓";

    }


    range.textContent =
      `${low} — ${high}`;


    /*
      Small penalty after
      many attempts.
    */

    if (
      attempts >= 8
    ) {

      message.textContent =
        "FEWER ATTEMPTS = MORE POINTS";

    }


    updateScore();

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
      newNumber,
      250
    );

  }


  /* =====================================
     BUTTON
  ===================================== */

  guessButton.addEventListener(
    "click",
    makeGuess
  );


  /* =====================================
     ENTER KEY
  ===================================== */

  input.addEventListener(
    "keydown",
    event => {

      if (
        event.key ===
        "Enter"
      ) {

        event.preventDefault();

        makeGuess();

      }

    }
  );


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    if (
      event.key ===
      "Enter"
    ) {

      makeGuess();

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    input.focus();

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      No timer in this game.
    */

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


    input.disabled =
      true;

    guessButton.disabled =
      true;


    message.textContent =
      "GAME COMPLETE";


    hint.textContent =
      `FINAL SCORE: ${
        mode === 1
          ? score1
          : Math.max(
              score1,
              score2
            )
      }`;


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
      900
    );

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;

  }


  /* =====================================
     START
  ===================================== */

  updateScore();

  newNumber();


  return {

    keydown,

    control,

    pause,

    destroy

  };

}