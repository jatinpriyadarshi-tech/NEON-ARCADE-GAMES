/* =========================================
   NEON MATH RUSH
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
    <div class="math-game">

      <div class="math-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="mathScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="mathTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "CORRECT"}
          </small>
          <strong id="mathScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div class="math-board">

        <div class="math-label">
          SOLVE THE EQUATION
        </div>

        <div
          id="mathQuestion"
          class="math-question"
        >
          5 + 3 = ?
        </div>

        <div
          id="mathOptions"
          class="math-options"
        ></div>

      </div>


      <div
        id="mathMessage"
        class="math-message"
      >
        CHOOSE THE CORRECT ANSWER
      </div>


      <div class="math-help">
        FAST ANSWERS = MORE POINTS
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .math-game {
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


    .math-hud {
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


    .math-hud div {
      min-width: 70px;
    }


    .math-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .math-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .math-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      width: min(
        620px,
        90%
      );

      padding:
        45px 25px;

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


    .math-label {
      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .math-question {
      margin-top: 25px;

      color: #00efff;

      font-size:
        clamp(32px, 7vw, 58px);

      font-weight: 900;

      letter-spacing: 3px;

      text-shadow:
        0 0 20px
        rgba(0,239,255,.3);
    }


    .math-options {
      display: grid;

      grid-template-columns:
        repeat(2, 1fr);

      gap: 12px;

      margin-top: 30px;
    }


    .math-option {
      min-height: 60px;

      border:
        1px solid #304052;

      border-radius: 9px;

      background:
        #090e16;

      color: #d9e2ec;

      cursor: pointer;

      font-size: 18px;

      font-weight: 900;

      transition:
        .12s;
    }


    .math-option:hover {
      border-color:
        #00efff;

      color:
        #00efff;

      background:
        #0b1820;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.12);

      transform:
        translateY(-2px);
    }


    .math-option.correct {
      border-color:
        #5cff9d;

      color:
        #5cff9d;

      background:
        #071b12;

      box-shadow:
        0 0 22px
        rgba(92,255,157,.35);
    }


    .math-option.wrong {
      border-color:
        #ff147d;

      color:
        #ff147d;

      background:
        #1b0711;

      box-shadow:
        0 0 22px
        rgba(255,20,125,.35);
    }


    .math-message {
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


    .math-help {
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

      .math-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .math-hud div {
        min-width: 55px;
      }


      .math-hud strong {
        font-size: 14px;
      }


      .math-board {
        padding:
          35px 15px;
      }


      .math-options {
        gap: 8px;
      }


      .math-option {
        min-height: 52px;

        font-size: 16px;
      }


      .math-message {
        bottom: 85px;
      }


      .math-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const question =
    container.querySelector(
      "#mathQuestion"
    );

  const options =
    container.querySelector(
      "#mathOptions"
    );

  const message =
    container.querySelector(
      "#mathMessage"
    );

  const score1Text =
    container.querySelector(
      "#mathScore1"
    );

  const score2Text =
    container.querySelector(
      "#mathScore2"
    );

  const timeText =
    container.querySelector(
      "#mathTime"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let correct = 0;

  let timeLeft = 30;

  let currentPlayer = 1;

  let answer = 0;

  let questionStart = 0;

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
        : correct;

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
     RANDOM INTEGER
  ===================================== */

  function random(
    min,
    max
  ) {

    return Math.floor(
      Math.random() *
      (
        max - min + 1
      )
    ) + min;

  }


  /* =====================================
     CREATE QUESTION
  ===================================== */

  function createQuestion() {

    if (
      !running
    ) {

      return;

    }


    /*
      Difficulty increases
      during the game.
    */

    const elapsed =
      30 -
      timeLeft;


    const difficulty =
      Math.min(
        3,
        Math.floor(
          elapsed / 10
        )
      );


    let a;
    let b;
    let operator;


    if (
      difficulty === 0
    ) {

      a =
        random(
          1,
          15
        );

      b =
        random(
          1,
          15
        );

      operator =
        Math.random() <
        .5
          ? "+"
          : "-";

    } else if (
      difficulty === 1
    ) {

      a =
        random(
          5,
          30
        );

      b =
        random(
          2,
          20
        );

      const operators =
        [
          "+",
          "-",
          "×"
        ];

      operator =
        operators[
          random(
            0,
            operators.length - 1
          )
        ];

    } else {

      a =
        random(
          5,
          50
        );

      b =
        random(
          2,
          25
        );

      const operators =
        [
          "+",
          "-",
          "×",
          "÷"
        ];

      operator =
        operators[
          random(
            0,
            operators.length - 1
          )
        ];

    }


    /*
      Avoid negative subtraction.
    */

    if (
      operator === "-" &&
      b > a
    ) {

      [
        a,
        b
      ] = [
        b,
        a
      ];

    }


    /*
      Division should have
      a clean integer answer.
    */

    if (
      operator === "÷"
    ) {

      answer =
        random(
          2,
          12
        );

      b =
        random(
          2,
          10
        );

      a =
        answer *
        b;

    }


    if (
      operator === "+"
    ) {

      answer =
        a + b;

    }


    if (
      operator === "-"
    ) {

      answer =
        a - b;

    }


    if (
      operator === "×"
    ) {

      answer =
        a * b;

    }


    if (
      operator === "÷"
    ) {

      /*
        answer already calculated.
      */

    }


    question.textContent =
      `${a} ${operator} ${b} = ?`;


    questionStart =
      performance.now();


    createOptions();

  }


  /* =====================================
     OPTIONS
  ===================================== */

  function createOptions() {

    options.innerHTML =
      "";


    const answers =
      new Set();


    answers.add(
      answer
    );


    while (
      answers.size < 4
    ) {

      const offset =
        random(
          -12,
          12
        );


      const wrong =
        answer +
        offset;


      if (
        wrong >= 0 &&
        wrong !== answer
      ) {

        answers.add(
          wrong
        );

      }

    }


    const shuffled =
      [...answers].sort(
        () =>
          Math.random() -
          .5
      );


    shuffled.forEach(
      value => {

        const button =
          document.createElement(
            "button"
          );


        button.className =
          "math-option";


        button.textContent =
          value;


        button.addEventListener(
          "click",
          () => {

            checkAnswer(
              value,
              button
            );

          }
        );


        options.appendChild(
          button
        );

      }
    );


    message.textContent =
      mode === 2
        ? `PLAYER ${currentPlayer}`
        : "SOLVE IT";


    updateScore();

  }


  /* =====================================
     CHECK ANSWER
  ===================================== */

  function checkAnswer(
    value,
    button
  ) {

    if (
      !running ||
      getPaused()
    ) {

      return;

    }


    /*
      Disable all answers
      for this question.
    */

    [
      ...options.children
    ].forEach(
      option => {

        option.disabled =
          true;

      }
    );


    const reaction =
      performance.now() -
      questionStart;


    if (
      value === answer
    ) {

      button.classList.add(
        "correct"
      );


      /*
        Faster answer gets
        more points.
      */

      const points =
        Math.max(
          10,
          Math.round(
            100 -
            reaction / 12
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


      correct++;


      message.textContent =
        `CORRECT +${points}`;


      updateScore();


    } else {

      button.classList.add(
        "wrong"
      );


      /*
        Highlight correct answer.
      */

      [
        ...options.children
      ].forEach(
        option => {

          if (
            Number(
              option.textContent
            ) ===
            answer
          ) {

            option.classList.add(
              "correct"
            );

          }

        }
      );


      if (
        currentPlayer === 1
      ) {

        score1 =
          Math.max(
            0,
            score1 - 15
          );

      } else {

        score2 =
          Math.max(
            0,
            score2 - 15
          );

      }


      message.textContent =
        `WRONG • ANSWER ${answer}`;


      updateScore();

    }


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


    setTimeout(
      () => {

        if (
          running
        ) {

          createQuestion();

        }

      },
      450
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


    message.textContent =
      "MATH RUSH COMPLETE";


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

    /*
      Number keys 1–4 select
      answer buttons.
    */

    const number =
      Number(
        event.key
      );


    if (
      number >= 1 &&
      number <= 4
    ) {

      const button =
        options.children[
          number - 1
        ];


      if (
        button
      ) {

        button.click();

      }

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Answer buttons are
      touch friendly.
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

  createQuestion();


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