/* =========================================
   NEON REACTION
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
    <div class="reaction-game">

      <div class="reaction-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="reactionScore1">0</strong>
        </div>

        <div>
          <small>ROUND</small>
          <strong id="reactionRound">1</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "BEST"}
          </small>
          <strong id="reactionScore2">
            ${mode === 2 ? "0" : "--"}
          </strong>
        </div>

      </div>


      <div
        id="reactionBoard"
        class="reaction-board"
      >

        <button
          id="reactionButton"
          class="reaction-button"
        >
          WAIT
        </button>

      </div>


      <div
        id="reactionMessage"
        class="reaction-message"
      >
        WAIT FOR GREEN
      </div>


      <div class="reaction-help">

        P1:
        <span>SPACE / CLICK</span>

        ${
          mode === 2
            ? `
              <b>•</b>
              P2:
              <span>ENTER / CLICK</span>
            `
            : ""
        }

      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .reaction-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #151b2b,
          #050608 75%
        );
    }


    .reaction-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 30;

      display: flex;

      gap: 30px;

      padding: 9px 18px;

      background:
        rgba(5,5,8,.92);

      border:
        1px solid #293748;

      border-radius: 8px;

      text-align: center;
    }


    .reaction-hud div {
      min-width: 70px;
    }


    .reaction-hud small {
      display: block;

      color: #59697a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .reaction-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .reaction-board {
      position: absolute;

      inset: 0;

      display: flex;

      align-items: center;
      justify-content: center;

      background:
        radial-gradient(
          circle,
          rgba(0,239,255,.06),
          transparent 45%
        );
    }


    .reaction-button {
      width: 220px;
      height: 220px;

      border: 0;

      border-radius: 50%;

      cursor: pointer;

      color: #596274;

      background:
        radial-gradient(
          circle,
          #151b25,
          #080a0e
        );

      box-shadow:
        0 0 30px
        rgba(0,239,255,.12),

        inset 0 0 30px
        rgba(255,255,255,.02);

      font-size: 18px;

      font-weight: 900;

      letter-spacing: 3px;

      transition:
        .12s;
    }


    .reaction-button:hover {
      transform:
        scale(1.03);
    }


    .reaction-button.ready {
      color: #ffe600;

      box-shadow:
        0 0 35px
        rgba(255,230,0,.35),

        inset 0 0 35px
        rgba(255,230,0,.08);
    }


    .reaction-button.go {
      color: #5cff9d;

      background:
        radial-gradient(
          circle,
          #0c3627,
          #06130e
        );

      box-shadow:
        0 0 60px
        rgba(92,255,157,.75),

        inset 0 0 35px
        rgba(92,255,157,.12);
    }


    .reaction-button.too-early {
      color: #ff147d;

      background:
        radial-gradient(
          circle,
          #36091f,
          #0d0308
        );

      box-shadow:
        0 0 50px
        rgba(255,20,125,.55);
    }


    .reaction-ripple {
      position: absolute;

      width: 30px;
      height: 30px;

      border:
        2px solid
        #5cff9d;

      border-radius: 50%;

      pointer-events: none;

      animation:
        reactionRipple .55s
        ease-out forwards;
    }


    @keyframes reactionRipple {

      from {
        transform: scale(.5);

        opacity: 1;
      }

      to {
        transform: scale(8);

        opacity: 0;
      }

    }


    .reaction-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 30;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .reaction-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 30;

      color: #414752;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .reaction-help span {
      color: #8a929f;
    }


    .reaction-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .reaction-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .reaction-hud div {
        min-width: 55px;
      }


      .reaction-hud strong {
        font-size: 14px;
      }


      .reaction-button {
        width: 170px;
        height: 170px;

        font-size: 14px;
      }


      .reaction-message {
        bottom: 85px;
      }


      .reaction-help {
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
      "#reactionBoard"
    );

  const button =
    container.querySelector(
      "#reactionButton"
    );

  const score1Text =
    container.querySelector(
      "#reactionScore1"
    );

  const score2Text =
    container.querySelector(
      "#reactionScore2"
    );

  const roundText =
    container.querySelector(
      "#reactionRound"
    );

  const message =
    container.querySelector(
      "#reactionMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let waiting = false;

  let canReact = false;

  let round = 1;

  const maxRounds =
    mode === 2
      ? 5
      : 10;

  let score1 = 0;

  let score2 = 0;

  let best = null;

  let startTime = 0;

  let timer = null;

  let player1Reacted = false;

  let player2Reacted = false;


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      mode === 2
        ? score2
        : best === null
          ? "--"
          : `${best}ms`;

    roundText.textContent =
      round;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     START ROUND
  ===================================== */

  function startRound() {

    if (
      !running
    ) {

      return;

    }


    waiting = true;

    canReact = false;

    player1Reacted = false;

    player2Reacted = false;


    button.className =
      "reaction-button ready";

    button.textContent =
      "WAIT";


    message.textContent =
      "DON'T CLICK YET";


    const delay =
      1200 +
      Math.random() *
      3000;


    timer =
      setTimeout(
        () => {

          if (
            !running
          ) {

            return;

          }


          canReact = true;

          waiting = false;

          startTime =
            performance.now();


          button.className =
            "reaction-button go";

          button.textContent =
            "GO!";


          message.textContent =
            "CLICK NOW";

        },
        delay
      );

  }


  /* =====================================
     REACT
  ===================================== */

  function react(
    playerNumber
  ) {

    if (
      !running ||
      getPaused()
    ) {

      return;

    }


    /*
      Too early
    */

    if (
      waiting &&
      !canReact
    ) {

      tooEarly(
        playerNumber
      );

      return;

    }


    if (
      !canReact
    ) {

      return;

    }


    if (
      playerNumber === 1 &&
      player1Reacted
    ) {

      return;

    }


    if (
      playerNumber === 2 &&
      player2Reacted
    ) {

      return;

    }


    const reaction =
      Math.round(
        performance.now() -
        startTime
      );


    if (
      playerNumber === 1
    ) {

      player1Reacted = true;

      /*
        Higher score for
        faster reaction.
      */

      const points =
        Math.max(
          1,
          Math.round(
            1000 /
            reaction *
            100
          )
        );


      score1 +=
        points;


      if (
        best === null ||
        reaction < best
      ) {

        best =
          reaction;

      }

    } else {

      player2Reacted = true;


      const points =
        Math.max(
          1,
          Math.round(
            1000 /
            reaction *
            100
          )
        );


      score2 +=
        points;

    }


    updateScore();


    createRipple();


    /*
      1P ends round immediately.
    */

    if (
      mode === 1
    ) {

      finishRound(
        reaction
      );

      return;

    }


    /*
      2P waits for both players.
    */

    if (
      player1Reacted &&
      player2Reacted
    ) {

      finishRound();

    }

  }


  /* =====================================
     TOO EARLY
  ===================================== */

  function tooEarly(
    playerNumber
  ) {

    if (
      timer
    ) {

      clearTimeout(
        timer
      );

    }


    waiting = false;

    canReact = false;


    button.className =
      "reaction-button too-early";

    button.textContent =
      "TOO EARLY";


    message.textContent =
      `PLAYER ${playerNumber} TOO EARLY`;


    /*
      Penalty
    */

    if (
      playerNumber === 1
    ) {

      score1 =
        Math.max(
          0,
          score1 - 100
        );

    } else {

      score2 =
        Math.max(
          0,
          score2 - 100
        );

    }


    updateScore();


    setTimeout(
      () => {

        if (
          running
        ) {

          round++;

          if (
            round >
            maxRounds
          ) {

            finish();

          } else {

            startRound();

          }

        }

      },
      800
    );

  }


  /* =====================================
     FINISH ROUND
  ===================================== */

  function finishRound(
    reaction
  ) {

    canReact = false;

    waiting = false;


    if (
      reaction
    ) {

      button.textContent =
        `${reaction} MS`;

      message.textContent =
        reaction < 250
          ? "LIGHTNING FAST"
          : reaction < 400
            ? "FAST"
            : "KEEP PRACTICING";

    } else {

      button.textContent =
        "ROUND DONE";

      message.textContent =
        "BOTH PLAYERS REACTED";

    }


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


        startRound();

      },
      1000
    );

  }


  /* =====================================
     RIPPLE
  ===================================== */

  function createRipple() {

    const ripple =
      document.createElement(
        "div"
      );


    ripple.className =
      "reaction-ripple";


    ripple.style.left =
      `${
        board.clientWidth / 2
      }px`;


    ripple.style.top =
      `${
        board.clientHeight / 2
      }px`;


    board.appendChild(
      ripple
    );


    setTimeout(
      () => {

        ripple.remove();

      },
      600
    );

  }


  /* =====================================
     FINISH GAME
  ===================================== */

  function finish() {

    if (
      !running
    ) {

      return;

    }


    running = false;

    canReact = false;

    waiting = false;


    if (
      timer
    ) {

      clearTimeout(
        timer
      );

    }


    button.className =
      "reaction-button";


    button.textContent =
      "FINISH";


    message.textContent =
      "REACTION TEST COMPLETE";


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

  button.addEventListener(
    "click",
    () => {

      react(1);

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
      "Space"
    ) {

      event.preventDefault();

      react(1);

    }


    if (
      mode === 2 &&
      event.code ===
      "Enter"
    ) {

      event.preventDefault();

      react(2);

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    if (
      action ===
      "action"
    ) {

      react(1);

    }

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Reaction timing pauses
      through the main game's
      pause system.
    */

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;


    if (
      timer
    ) {

      clearTimeout(
        timer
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

        startRound();

      }

    },
    300
  );


  return {

    keydown,

    control,

    pause,

    destroy

  };

}