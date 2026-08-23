/* =========================================
   NEON COLOR MATCH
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
    <div class="color-game">

      <div class="color-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="colorScore1">0</strong>
        </div>

        <div>
          <small>ROUND</small>
          <strong id="colorRound">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "TIME"}
          </small>
          <strong id="colorScore2">
            ${mode === 2 ? "0" : "30"}
          </strong>
        </div>

      </div>


      <div class="color-board">

        <div class="color-label">
          SELECT THE COLOR
        </div>

        <div
          id="colorWord"
          class="color-word"
        >
          RED
        </div>

        <div
          id="colorOptions"
          class="color-options"
        ></div>

      </div>


      <div
        id="colorMessage"
        class="color-message"
      >
        MATCH THE WORD WITH THE COLOR
      </div>


      <div class="color-help">
        CHOOSE THE CORRECT COLOR AS FAST AS POSSIBLE
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .color-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #17182b,
          #050608 75%
        );
    }


    .color-hud {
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


    .color-hud div {
      min-width: 70px;
    }


    .color-hud small {
      display: block;

      color: #5d6072;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .color-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .color-board {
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
        rgba(7,10,17,.8);

      border:
        1px solid #293342;

      border-radius: 14px;

      box-shadow:
        0 0 40px
        rgba(0,239,255,.05);
    }


    .color-label {
      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 3px;
    }


    .color-word {
      margin-top: 20px;

      font-size:
        clamp(35px, 8vw, 65px);

      font-weight: 900;

      letter-spacing: 5px;

      text-shadow:
        0 0 25px
        rgba(255,255,255,.15);
    }


    .color-options {
      display: grid;

      grid-template-columns:
        repeat(4, 1fr);

      gap: 12px;

      margin-top: 35px;
    }


    .color-option {
      height: 65px;

      border: 0;

      border-radius: 9px;

      cursor: pointer;

      color: #fff;

      font-size: 10px;

      font-weight: 900;

      letter-spacing: 1px;

      opacity: .75;

      transition:
        .12s;
    }


    .color-option:hover {
      opacity: 1;

      transform:
        translateY(-3px);

      box-shadow:
        0 0 20px
        rgba(255,255,255,.15);
    }


    .color-option.correct {
      opacity: 1;

      transform:
        scale(1.05);

      box-shadow:
        0 0 25px
        rgba(92,255,157,.7);
    }


    .color-option.wrong {
      opacity: 1;

      box-shadow:
        0 0 25px
        rgba(255,20,125,.7);
    }


    .color-red {
      background:
        #ff147d;
    }


    .color-blue {
      background:
        #00aaff;
    }


    .color-yellow {
      background:
        #e6c400;
    }


    .color-green {
      background:
        #16b968;
    }


    .color-purple {
      background:
        #9b4dff;
    }


    .color-orange {
      background:
        #ff7b00;
    }


    .color-cyan {
      background:
        #00c8d8;
    }


    .color-pink {
      background:
        #ff4e9b;
    }


    .color-message {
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


    .color-help {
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

      .color-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .color-hud div {
        min-width: 55px;
      }


      .color-hud strong {
        font-size: 14px;
      }


      .color-options {
        grid-template-columns:
          repeat(2, 1fr);

        gap: 9px;

        margin-top: 25px;
      }


      .color-option {
        height: 55px;
      }


      .color-board {
        padding:
          35px 15px;
      }


      .color-message {
        bottom: 85px;
      }


      .color-help {
        bottom: 60px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const word =
    container.querySelector(
      "#colorWord"
    );

  const options =
    container.querySelector(
      "#colorOptions"
    );

  const message =
    container.querySelector(
      "#colorMessage"
    );

  const score1Text =
    container.querySelector(
      "#colorScore1"
    );

  const score2Text =
    container.querySelector(
      "#colorScore2"
    );

  const roundText =
    container.querySelector(
      "#colorRound"
    );


  /* =====================================
     COLORS
  ===================================== */

  const colors = [

    {
      name: "RED",
      className: "color-red"
    },

    {
      name: "BLUE",
      className: "color-blue"
    },

    {
      name: "YELLOW",
      className: "color-yellow"
    },

    {
      name: "GREEN",
      className: "color-green"
    },

    {
      name: "PURPLE",
      className: "color-purple"
    },

    {
      name: "ORANGE",
      className: "color-orange"
    },

    {
      name: "CYAN",
      className: "color-cyan"
    },

    {
      name: "PINK",
      className: "color-pink"
    }

  ];


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let score1 = 0;

  let score2 = 0;

  let round = 1;

  let currentPlayer = 1;

  let correctColor = null;

  let timeLeft = 30;

  let lastTime =
    performance.now();

  let animationId = null;


  const maxRounds =
    mode === 2
      ? 12
      : 20;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : Math.ceil(
            timeLeft
          );

    roundText.textContent =
      round;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     NEW ROUND
  ===================================== */

  function newRound() {

    if (
      !running
    ) {

      return;

    }


    /*
      Pick correct answer.
    */

    correctColor =
      colors[
        Math.floor(
          Math.random() *
          colors.length
        )
      ];


    /*
      Pick another random
      display color.

      This makes the game
      intentionally tricky:
      the WORD and its
      displayed color can
      be different.
    */

    let displayColor =
      colors[
        Math.floor(
          Math.random() *
          colors.length
        )
      ];


    /*
      Make sure it isn't
      always identical.
    */

    if (
      colors.length > 1 &&
      displayColor ===
      correctColor
    ) {

      displayColor =
        colors[
          (
            colors.indexOf(
              displayColor
            ) + 1
          ) %
          colors.length
        ];

    }


    word.textContent =
      correctColor.name;


    word.style.color =
      getComputedStyleColor(
        displayColor
      );


    options.innerHTML =
      "";


    /*
      Shuffle options.
    */

    const shuffled =
      [...colors]
        .sort(
          () =>
            Math.random() -
            .5
        )
        .slice(
          0,
          4
        );


    /*
      Ensure correct color
      is always available.
    */

    if (
      !shuffled.includes(
        correctColor
      )
    ) {

      shuffled[
        Math.floor(
          Math.random() *
          shuffled.length
        )
      ] =
        correctColor;

    }


    /*
      Remove duplicate objects
      by name.
    */

    const unique =
      [];


    shuffled.forEach(
      color => {

        if (
          !unique.some(
            item =>
              item.name ===
              color.name
          )
        ) {

          unique.push(
            color
          );

        }

      }
    );


    while (
      unique.length < 4
    ) {

      const random =
        colors[
          Math.floor(
            Math.random() *
            colors.length
          )
        ];


      if (
        !unique.some(
          item =>
            item.name ===
            random.name
        )
      ) {

        unique.push(
          random
        );

      }

    }


    unique
      .sort(
        () =>
          Math.random() -
          .5
      )
      .forEach(
        color => {

          const button =
            document.createElement(
              "button"
            );


          button.className =
            `color-option ${color.className}`;


          button.textContent =
            color.name;


          button.addEventListener(
            "click",
            () => {

              chooseColor(
                color,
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
        : "MATCH THE COLOR";


    updateScore();

  }


  /* =====================================
     CSS COLOR
  ===================================== */

  function getComputedStyleColor(
    color
  ) {

    const temp =
      document.createElement(
        "div"
      );


    temp.className =
      color.className;


    temp.style.position =
      "absolute";


    temp.style.visibility =
      "hidden";


    container.appendChild(
      temp
    );


    const value =
      getComputedStyle(
        temp
      ).backgroundColor;


    temp.remove();


    return value;

  }


  /* =====================================
     CHOOSE
  ===================================== */

  function chooseColor(
    selected,
    button
  ) {

    if (
      !running ||
      getPaused()
    ) {

      return;

    }


    /*
      Correct answer.
    */

    if (
      selected.name ===
      correctColor.name
    ) {

      button.classList.add(
        "correct"
      );


      const points =
        Math.max(
          10,
          100 -
          (
            round * 3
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


      message.textContent =
        `CORRECT +${points}`;


      updateScore();


      setTimeout(
        () => {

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


          newRound();

        },
        400
      );


      return;

    }


    /*
      Wrong answer.
    */

    button.classList.add(
      "wrong"
    );


    /*
      Small penalty.
    */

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
      "WRONG COLOR";


    updateScore();


    setTimeout(
      () => {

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


        newRound();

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
      "COLOR TEST COMPLETE";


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
      1–4 select answer.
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
      Buttons are touch friendly.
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

  newRound();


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