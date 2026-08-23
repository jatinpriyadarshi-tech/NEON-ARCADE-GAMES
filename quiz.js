/* =========================================
   NEON QUIZ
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
    <div class="quiz-game">

      <div class="quiz-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="quizScore1">0</strong>
        </div>

        <div>
          <small>QUESTION</small>
          <strong id="quizNumber">1/10</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "CORRECT"}
          </small>
          <strong id="quizScore2">0</strong>
        </div>

      </div>


      <div class="quiz-board">

        <div class="quiz-category">
          GENERAL QUIZ
        </div>

        <div
          id="quizQuestion"
          class="quiz-question"
        >
          Loading...
        </div>

        <div
          id="quizOptions"
          class="quiz-options"
        ></div>

      </div>


      <div
        id="quizMessage"
        class="quiz-message"
      >
        CHOOSE YOUR ANSWER
      </div>


      <div class="quiz-help">
        1–4 TO SELECT ANSWER
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .quiz-game {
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


    .quiz-hud {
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


    .quiz-hud div {
      min-width: 70px;
    }


    .quiz-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .quiz-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .quiz-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      width: min(
        700px,
        90%
      );

      padding:
        40px 25px;

      text-align: center;

      background:
        rgba(7,10,17,.84);

      border:
        1px solid #293342;

      border-radius: 14px;

      box-shadow:
        0 0 40px
        rgba(0,239,255,.05);
    }


    .quiz-category {
      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .quiz-question {
      min-height: 80px;

      display: flex;

      align-items: center;
      justify-content: center;

      margin-top: 18px;

      color: #e9f3ff;

      font-size:
        clamp(18px, 3vw, 27px);

      font-weight: 800;

      line-height: 1.35;
    }


    .quiz-options {
      display: grid;

      grid-template-columns:
        repeat(2, 1fr);

      gap: 12px;

      margin-top: 25px;
    }


    .quiz-option {
      min-height: 58px;

      padding:
        10px 14px;

      border:
        1px solid #304052;

      border-radius: 9px;

      background:
        #090e16;

      color: #cbd5df;

      cursor: pointer;

      font-size: 13px;

      font-weight: 800;

      transition:
        .12s;
    }


    .quiz-option:hover {
      border-color:
        #00efff;

      color:
        #00efff;

      background:
        #0b1820;

      transform:
        translateY(-2px);
    }


    .quiz-option.correct {
      border-color:
        #5cff9d;

      color:
        #5cff9d;

      background:
        #071b12;

      box-shadow:
        0 0 20px
        rgba(92,255,157,.3);
    }


    .quiz-option.wrong {
      border-color:
        #ff147d;

      color:
        #ff147d;

      background:
        #1b0711;

      box-shadow:
        0 0 20px
        rgba(255,20,125,.3);
    }


    .quiz-option:disabled {
      cursor:
        default;
    }


    .quiz-message {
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


    .quiz-help {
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

      .quiz-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .quiz-hud div {
        min-width: 55px;
      }


      .quiz-hud strong {
        font-size: 14px;
      }


      .quiz-board {
        padding:
          30px 14px;
      }


      .quiz-options {
        gap: 8px;
      }


      .quiz-option {
        min-height: 54px;

        padding:
          8px;

        font-size: 11px;
      }


      .quiz-message {
        bottom: 85px;
      }


      .quiz-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const questionText =
    container.querySelector(
      "#quizQuestion"
    );

  const options =
    container.querySelector(
      "#quizOptions"
    );

  const message =
    container.querySelector(
      "#quizMessage"
    );

  const score1Text =
    container.querySelector(
      "#quizScore1"
    );

  const score2Text =
    container.querySelector(
      "#quizScore2"
    );

  const questionNumber =
    container.querySelector(
      "#quizNumber"
    );


  /* =====================================
     QUESTIONS
  ===================================== */

  const questions = [

    {
      q: "Which language is mainly used to structure web pages?",
      options: [
        "HTML",
        "Python",
        "C",
        "Java"
      ],
      answer: 0
    },

    {
      q: "Which language is commonly used to style web pages?",
      options: [
        "CSS",
        "SQL",
        "C++",
        "Java"
      ],
      answer: 0
    },

    {
      q: "Which language makes web pages interactive?",
      options: [
        "JavaScript",
        "HTML",
        "CSS",
        "SQL"
      ],
      answer: 0
    },

    {
      q: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Processing User"
      ],
      answer: 0
    },

    {
      q: "Which device is used to point and click?",
      options: [
        "Mouse",
        "Printer",
        "Speaker",
        "Router"
      ],
      answer: 0
    },

    {
      q: "Which one is a programming language?",
      options: [
        "Python",
        "Chrome",
        "Windows",
        "GitHub"
      ],
      answer: 0
    },

    {
      q: "What does RAM stand for?",
      options: [
        "Random Access Memory",
        "Read Access Machine",
        "Rapid Application Module",
        "Random Application Memory"
      ],
      answer: 0
    },

    {
      q: "Which planet is known as the Red Planet?",
      options: [
        "Mars",
        "Earth",
        "Venus",
        "Jupiter"
      ],
      answer: 0
    },

    {
      q: "How many days are there in a week?",
      options: [
        "7",
        "5",
        "6",
        "8"
      ],
      answer: 0
    },

    {
      q: "Which is the largest ocean on Earth?",
      options: [
        "Pacific Ocean",
        "Indian Ocean",
        "Atlantic Ocean",
        "Arctic Ocean"
      ],
      answer: 0
    },

    {
      q: "Which symbol is used for comments in JavaScript?",
      options: [
        "//",
        "##",
        "<!--",
        "\\\\"
      ],
      answer: 0
    },

    {
      q: "Which file extension is normally used for CSS?",
      options: [
        ".css",
        ".html",
        ".js",
        ".py"
      ],
      answer: 0
    },

    {
      q: "Which file extension is normally used for JavaScript?",
      options: [
        ".js",
        ".css",
        ".html",
        ".java"
      ],
      answer: 0
    },

    {
      q: "Which one is a version control system?",
      options: [
        "Git",
        "Chrome",
        "Linux",
        "Node"
      ],
      answer: 0
    },

    {
      q: "What is the full form of URL?",
      options: [
        "Uniform Resource Locator",
        "Universal Resource Link",
        "Uniform Read Location",
        "User Resource Locator"
      ],
      answer: 0
    }

  ];


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let currentPlayer = 1;

  let currentQuestion = 0;

  let correctAnswers = 0;

  let locked = false;


  /*
    Shuffle question order.
  */

  const quizQuestions =
    [...questions].sort(
      () =>
        Math.random() -
        .5
    );


  const maxQuestions =
    mode === 2
      ? 10
      : 10;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : correctAnswers;


    questionNumber.textContent =
      `${Math.min(
        currentQuestion + 1,
        maxQuestions
      )}/${maxQuestions}`;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     LOAD QUESTION
  ===================================== */

  function loadQuestion() {

    if (
      !running
    ) {

      return;

    }


    if (
      currentQuestion >=
      maxQuestions
    ) {

      finish();

      return;

    }


    locked = false;


    const data =
      quizQuestions[
        currentQuestion %
        quizQuestions.length
      ];


    questionText.textContent =
      data.q;


    options.innerHTML =
      "";


    data.options.forEach(
      (
        optionText,
        index
      ) => {

        const button =
          document.createElement(
            "button"
          );


        button.className =
          "quiz-option";


        button.textContent =
          `${index + 1}. ${optionText}`;


        button.addEventListener(
          "click",
          () => {

            answerQuestion(
              index,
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
        ? `PLAYER ${currentPlayer} — CHOOSE`
        : "CHOOSE YOUR ANSWER";


    updateScore();

  }


  /* =====================================
     ANSWER
  ===================================== */

  function answerQuestion(
    selected,
    button
  ) {

    if (
      !running ||
      locked ||
      getPaused()
    ) {

      return;

    }


    locked = true;


    const data =
      quizQuestions[
        currentQuestion %
        quizQuestions.length
      ];


    [
      ...options.children
    ].forEach(
      option => {

        option.disabled =
          true;

      }
    );


    if (
      selected ===
      data.answer
    ) {

      button.classList.add(
        "correct"
      );


      const points = 100;


      if (
        currentPlayer === 1
      ) {

        score1 +=
          points;

      } else {

        score2 +=
          points;

      }


      correctAnswers++;


      message.textContent =
        `CORRECT +${points}`;


    } else {

      button.classList.add(
        "wrong"
      );


      /*
        Show correct answer.
      */

      const correctButton =
        options.children[
          data.answer
        ];


      if (
        correctButton
      ) {

        correctButton.classList.add(
          "correct"
        );

      }


      if (
        currentPlayer === 1
      ) {

        score1 =
          Math.max(
            0,
            score1 - 25
          );

      } else {

        score2 =
          Math.max(
            0,
            score2 - 25
          );

      }


      message.textContent =
        "WRONG ANSWER";

    }


    updateScore();


    /*
      Move to next question.
    */

    setTimeout(
      () => {

        if (
          !running
        ) {

          return;

        }


        currentQuestion++;


        if (
          mode === 2
        ) {

          currentPlayer =
            currentPlayer === 1
              ? 2
              : 1;

        }


        loadQuestion();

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


    questionText.textContent =
      "QUIZ COMPLETE";


    options.innerHTML =
      "";


    message.textContent =
      `CORRECT: ${correctAnswers}/${maxQuestions}`;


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
      Buttons are touch friendly.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Quiz has no timer.
    */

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

  loadQuestion();


  return {

    keydown,

    control,

    pause,

    destroy

  };

}