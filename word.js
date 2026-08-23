/* =========================================
   NEON WORD SCRAMBLE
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
    <div class="word-game">

      <div class="word-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="wordScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="wordTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "WORDS"}
          </small>

          <strong id="wordScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div class="word-board">

        <div class="word-label">
          UNSCRAMBLE THE WORD
        </div>

        <div
          id="wordScrambled"
          class="word-scrambled"
        >
          NEON
        </div>

        <div
          id="wordHint"
          class="word-hint"
        >
          TYPE THE ORIGINAL WORD
        </div>

        <div class="word-input-row">

          <input
            id="wordInput"
            class="word-input"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="Your answer..."
          />

          <button
            id="wordSubmit"
            class="word-submit"
          >
            CHECK
          </button>

        </div>

      </div>


      <div
        id="wordMessage"
        class="word-message"
      >
        UNSCRAMBLE IT
      </div>


      <div class="word-help">
        TYPE THE CORRECT WORD AS FAST AS POSSIBLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .word-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #17182c,
          #050608 75%
        );
    }


    .word-hud {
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


    .word-hud div {
      min-width: 70px;
    }


    .word-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .word-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .word-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      width: min(
        650px,
        90%
      );

      padding:
        48px 25px;

      text-align: center;

      background:
        rgba(7,10,17,.82);

      border:
        1px solid #293342;

      border-radius: 14px;

      box-shadow:
        0 0 40px
        rgba(0,239,255,.05);
    }


    .word-label {
      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .word-scrambled {
      margin-top: 22px;

      color: #00efff;

      font-size:
        clamp(30px, 7vw, 58px);

      font-weight: 900;

      letter-spacing: 7px;

      text-shadow:
        0 0 22px
        rgba(0,239,255,.3);

      word-break: break-word;
    }


    .word-hint {
      min-height: 22px;

      margin-top: 12px;

      color: #697180;

      font-size: 9px;

      letter-spacing: 1px;
    }


    .word-input-row {
      display: flex;

      justify-content: center;

      gap: 10px;

      margin-top: 28px;
    }


    .word-input {
      width: min(
        350px,
        65%
      );

      padding:
        13px 16px;

      outline: none;

      border:
        1px solid #354357;

      border-radius: 8px;

      background:
        #080c13;

      color: #fff;

      font-size: 16px;

      text-align: center;

      letter-spacing: 2px;
    }


    .word-input:focus {
      border-color:
        #00efff;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.15);
    }


    .word-input.correct {
      border-color:
        #5cff9d;

      box-shadow:
        0 0 20px
        rgba(92,255,157,.25);
    }


    .word-input.wrong {
      border-color:
        #ff147d;

      box-shadow:
        0 0 20px
        rgba(255,20,125,.25);
    }


    .word-submit {
      padding:
        0 20px;

      border:
        1px solid #00efff;

      border-radius: 8px;

      background:
        #07141a;

      color: #00efff;

      font-weight: 900;

      cursor: pointer;

      transition:
        .15s;
    }


    .word-submit:hover {
      background:
        #00efff;

      color:
        #050608;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.3);
    }


    .word-submit:disabled {
      opacity: .4;

      cursor:
        not-allowed;
    }


    .word-message {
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


    .word-help {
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

      .word-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .word-hud div {
        min-width: 55px;
      }


      .word-hud strong {
        font-size: 14px;
      }


      .word-board {
        padding:
          38px 15px;
      }


      .word-input-row {
        flex-direction:
          column;

        align-items:
          center;
      }


      .word-input {
        width: 90%;
      }


      .word-submit {
        height: 44px;

        width: 130px;
      }


      .word-message {
        bottom: 85px;
      }


      .word-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const scrambledText =
    container.querySelector(
      "#wordScrambled"
    );

  const hint =
    container.querySelector(
      "#wordHint"
    );

  const input =
    container.querySelector(
      "#wordInput"
    );

  const submit =
    container.querySelector(
      "#wordSubmit"
    );

  const message =
    container.querySelector(
      "#wordMessage"
    );

  const score1Text =
    container.querySelector(
      "#wordScore1"
    );

  const score2Text =
    container.querySelector(
      "#wordScore2"
    );

  const timeText =
    container.querySelector(
      "#wordTime"
    );


  /* =====================================
     WORD LIST
  ===================================== */

  const words = [

    "code",
    "game",
    "neon",
    "pixel",
    "arcade",
    "browser",
    "coding",
    "github",
    "website",
    "program",
    "keyboard",
    "computer",
    "developer",
    "javascript",
    "function",
    "variable",
    "project",
    "network",
    "digital",
    "future",
    "technology",
    "algorithm",
    "database",
    "console",
    "terminal",
    "software",
    "hardware",
    "creative",
    "challenge",
    "champion",
    "student",
    "frontend",
    "backend",
    "design",
    "internet",
    "gaming",
    "speed",
    "power",
    "winner",
    "reaction"

  ];


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let currentWord = "";

  let score1 = 0;

  let score2 = 0;

  let solved = 0;

  let currentPlayer = 1;

  let timeLeft = 30;

  let lastTime =
    performance.now();

  let animationId = null;

  let checking = false;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : solved;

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
     SHUFFLE WORD
  ===================================== */

  function shuffleWord(
    word
  ) {

    const chars =
      word.split("");

    let result =
      word;


    /*
      Try several times so the
      scrambled word isn't identical.
    */

    for (
      let i = 0;
      i < 10 &&
      result === word;
      i++
    ) {

      for (
        let j =
          chars.length - 1;

        j > 0;

        j--
      ) {

        const k =
          Math.floor(
            Math.random() *
            (j + 1)
          );


        [
          chars[j],
          chars[k]
        ] = [
          chars[k],
          chars[j]
        ];

      }


      result =
        chars.join("");
    }


    /*
      Fallback for very short words.
    */

    if (
      result === word &&
      word.length > 1
    ) {

      result =
        word.slice(1) +
        word[0];

    }


    return result;

  }


  /* =====================================
     NEW WORD
  ===================================== */

  function newWord() {

    if (
      !running
    ) {

      return;

    }


    let next =
      words[
        Math.floor(
          Math.random() *
          words.length
        )
      ];


    /*
      Avoid immediate duplicate.
    */

    if (
      words.length > 1 &&
      next === currentWord
    ) {

      next =
        words[
          (
            words.indexOf(
              next
            ) + 1
          ) %
          words.length
        ];

    }


    currentWord =
      next;


    scrambledText.textContent =
      shuffleWord(
        currentWord
      );


    hint.textContent =
      `${currentWord.length} LETTERS`;


    input.value =
      "";

    input.disabled =
      false;

    submit.disabled =
      false;

    checking = false;


    input.classList.remove(
      "correct",
      "wrong"
    );


    message.textContent =
      mode === 2
        ? `PLAYER ${currentPlayer} — UNSCRAMBLE`
        : "UNSCRAMBLE IT";


    input.focus();


    updateScore();

  }


  /* =====================================
     CHECK ANSWER
  ===================================== */

  function checkAnswer() {

    if (
      !running ||
      checking ||
      getPaused()
    ) {

      return;

    }


    const typed =
      input.value
        .trim()
        .toLowerCase();


    if (
      !typed
    ) {

      return;

    }


    checking = true;


    input.classList.remove(
      "correct",
      "wrong"
    );


    /*
      Correct.
    */

    if (
      typed ===
      currentWord.toLowerCase()
    ) {

      input.classList.add(
        "correct"
      );


      const points =
        Math.max(
          10,
          currentWord.length *
          12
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


      solved++;


      message.textContent =
        `CORRECT +${points}`;


      updateScore();


      setTimeout(
        () => {

          if (
            !running
          ) {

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


          newWord();

        },
        350
      );


      return;

    }


    /*
      Wrong.
    */

    input.classList.add(
      "wrong"
    );


    if (
      currentPlayer === 1
    ) {

      score1 =
        Math.max(
          0,
          score1 - 10
        );

    } else {

      score2 =
        Math.max(
          0,
          score2 - 10
        );

    }


    message.textContent =
      "WRONG — TRY AGAIN";


    checking = false;


    updateScore();


    setTimeout(
      () => {

        input.classList.remove(
          "wrong"
        );

        input.focus();

      },
      250
    );

  }


  /* =====================================
     EVENTS
  ===================================== */

  submit.addEventListener(
    "click",
    checkAnswer
  );


  input.addEventListener(
    "keydown",
    event => {

      if (
        event.key ===
        "Enter"
      ) {

        event.preventDefault();

        checkAnswer();

      }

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

    input.disabled =
      true;

    submit.disabled =
      true;


    scrambledText.textContent =
      "TIME UP";


    hint.textContent =
      `WORDS SOLVED: ${solved}`;


    message.textContent =
      "WORD SCRAMBLE COMPLETE";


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
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    if (
      event.code ===
      "Enter"
    ) {

      event.preventDefault();

      checkAnswer();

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

  newWord();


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