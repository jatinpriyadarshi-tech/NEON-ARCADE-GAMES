/* =========================================
   NEON TYPING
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
    <div class="typing-game">

      <div class="typing-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="typingScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="typingTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "WPM"}
          </small>
          <strong id="typingScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="typingBoard"
        class="typing-board"
      >

        <div class="typing-label">
          TYPE THIS WORD
        </div>

        <div
          id="typingWord"
          class="typing-word"
        >
          READY
        </div>

        <input
          id="typingInput"
          class="typing-input"
          type="text"
          autocomplete="off"
          spellcheck="false"
          placeholder="Type here..."
        />

        <div
          id="typingProgress"
          class="typing-progress"
        ></div>

      </div>


      <div
        id="typingMessage"
        class="typing-message"
      >
        START TYPING
      </div>


      <div class="typing-help">
        TYPE THE WORD AS FAST AS POSSIBLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .typing-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #16172b,
          #050608 75%
        );
    }


    .typing-hud {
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
        1px solid #302c43;

      border-radius: 8px;

      text-align: center;
    }


    .typing-hud div {
      min-width: 70px;
    }


    .typing-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .typing-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .typing-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      width: min(
        650px,
        88%
      );

      padding:
        55px 30px;

      text-align: center;

      background:
        rgba(7,10,17,.75);

      border:
        1px solid #293342;

      border-radius: 14px;

      box-shadow:
        0 0 40px
        rgba(0,239,255,.05);
    }


    .typing-label {
      margin-bottom: 14px;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .typing-word {
      min-height: 70px;

      display: flex;

      align-items: center;
      justify-content: center;

      color: #00efff;

      font-size:
        clamp(28px, 6vw, 52px);

      font-weight: 900;

      letter-spacing: 4px;

      text-shadow:
        0 0 20px
        rgba(0,239,255,.35);

      word-break: break-word;
    }


    .typing-input {
      width: min(
        420px,
        90%
      );

      margin-top: 25px;

      padding:
        14px 18px;

      outline: none;

      border:
        1px solid #354357;

      border-radius: 8px;

      background:
        #080c13;

      color: #fff;

      font-size: 17px;

      text-align: center;

      letter-spacing: 2px;

      transition:
        .15s;
    }


    .typing-input:focus {
      border-color:
        #00efff;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.15);
    }


    .typing-input.correct {
      border-color:
        #5cff9d;

      box-shadow:
        0 0 18px
        rgba(92,255,157,.25);
    }


    .typing-input.wrong {
      border-color:
        #ff147d;

      box-shadow:
        0 0 18px
        rgba(255,20,125,.25);
    }


    .typing-progress {
      width: 0%;

      height: 4px;

      margin:
        22px auto 0;

      border-radius: 10px;

      background:
        #00efff;

      box-shadow:
        0 0 10px
        rgba(0,239,255,.6);

      transition:
        width .08s linear;
    }


    .typing-message {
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


    .typing-help {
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

      .typing-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .typing-hud div {
        min-width: 55px;
      }


      .typing-hud strong {
        font-size: 14px;
      }


      .typing-board {
        padding:
          40px 15px;
      }


      .typing-input {
        font-size: 15px;
      }


      .typing-message {
        bottom: 85px;
      }


      .typing-help {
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
      "#typingInput"
    );

  const wordText =
    container.querySelector(
      "#typingWord"
    );

  const score1Text =
    container.querySelector(
      "#typingScore1"
    );

  const score2Text =
    container.querySelector(
      "#typingScore2"
    );

  const timeText =
    container.querySelector(
      "#typingTime"
    );

  const progress =
    container.querySelector(
      "#typingProgress"
    );

  const message =
    container.querySelector(
      "#typingMessage"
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
    "javascript",
    "computer",
    "developer",
    "website",
    "keyboard",
    "program",
    "function",
    "variable",
    "internet",
    "frontend",
    "backend",
    "student",
    "project",
    "coding",
    "github",
    "browser",
    "design",
    "digital",
    "network",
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
    "reaction",
    "speed",
    "power",
    "winner",
    "gaming"

  ];


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let timeLeft = 30;

  let currentWord = "";

  let correctWords = 0;

  let totalCharacters = 0;

  let currentPlayer = 1;

  let lastTime =
    performance.now();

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
        : calculateWPM();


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
     RANDOM WORD
  ===================================== */

  function nextWord() {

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
          Math.floor(
            Math.random() *
            words.length
          )
        ];

    }


    currentWord =
      next;


    wordText.textContent =
      currentWord;


    input.value =
      "";

    input.classList.remove(
      "correct",
      "wrong"
    );


    progress.style.width =
      "0%";


    input.focus();

  }


  /* =====================================
     CALCULATE WPM
  ===================================== */

  function calculateWPM() {

    const elapsed =
      30 -
      timeLeft;


    if (
      elapsed <= 0
    ) {

      return 0;

    }


    return Math.round(
      (
        totalCharacters /
        5
      ) /
      (
        elapsed / 60
      )
    );

  }


  /* =====================================
     CHECK INPUT
  ===================================== */

  function checkInput() {

    if (
      !running ||
      getPaused()
    ) {

      return;

    }


    const typed =
      input.value;


    /*
      Show progress.
    */

    const progressValue =
      Math.min(
        100,
        (
          typed.length /
          currentWord.length
        ) * 100
      );


    progress.style.width =
      `${progressValue}%`;


    /*
      Wrong character.
    */

    if (
      !currentWord.startsWith(
        typed
      )
    ) {

      input.classList.add(
        "wrong"
      );

      input.classList.remove(
        "correct"
      );


      return;

    }


    input.classList.remove(
      "wrong"
    );

    input.classList.add(
      "correct"
    );


    /*
      Complete word.
    */

    if (
      typed ===
      currentWord
    ) {

      completeWord();

    }

  }


  /* =====================================
     COMPLETE WORD
  ===================================== */

  function completeWord() {

    const points =
      currentWord.length *
      10;


    totalCharacters +=
      currentWord.length;


    correctWords++;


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


    message.textContent =
      `+${points} POINTS`;


    updateScore();


    nextWord();

  }


  /* =====================================
     INPUT
  ===================================== */

  input.addEventListener(
    "input",
    checkInput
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


    wordText.textContent =
      "TIME UP";


    message.textContent =
      "TYPING TEST COMPLETE";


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
      "Space"
    ) {

      /*
        Prevent game-wide
        Space actions while
        typing.
      */

      event.stopPropagation();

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


    input.removeEventListener(
      "input",
      checkInput
    );

  }


  /* =====================================
     START
  ===================================== */

  nextWord();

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