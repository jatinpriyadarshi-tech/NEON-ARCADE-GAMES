/* =========================================
   NEON MEMORY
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
    <div class="memory-game">

      <div class="memory-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="memoryScore1">0</strong>
        </div>

        <div class="memory-center">

          <small>MOVES</small>

          <strong id="memoryMoves">
            0
          </strong>

        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "PAIRS"}
          </small>

          <strong id="memoryScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>


      <div
        id="memoryBoard"
        class="memory-board"
      ></div>


      <div class="memory-help">

        ${
          mode === 1
            ? "MATCH ALL PAIRS"
            : "TAKE TURNS • MATCH MORE TO WIN"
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

    .memory-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      display: flex;
      align-items: center;
      justify-content: center;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #19142b,
          #050608 72%
        );
    }


    .memory-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 20;

      display: flex;
      align-items: center;

      gap: 35px;

      padding: 9px 18px;

      background:
        rgba(5,5,8,.9);

      border:
        1px solid #302b3b;

      border-radius: 8px;

      text-align: center;
    }


    .memory-hud div {
      min-width: 70px;
    }


    .memory-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .memory-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 18px;
    }


    .memory-center strong {
      color: #00efff;
    }


    .memory-board {
      width:
        min(520px, 88vw);

      display: grid;

      grid-template-columns:
        repeat(4, 1fr);

      gap: 9px;

      padding: 15px;

      margin-top: 20px;

      background:
        rgba(255,255,255,.015);

      border:
        1px solid #292833;

      border-radius: 12px;

      box-shadow:
        0 25px 70px
        rgba(0,0,0,.45);
    }


    .memory-card {
      aspect-ratio: 1;

      position: relative;

      border: 0;

      background: transparent;

      perspective: 700px;

      padding: 0;
    }


    .memory-card-inner {
      width: 100%;
      height: 100%;

      position: relative;

      transform-style:
        preserve-3d;

      transition:
        transform .35s
        cubic-bezier(.2,.8,.2,1);
    }


    .memory-card.flipped
    .memory-card-inner,

    .memory-card.matched
    .memory-card-inner {

      transform:
        rotateY(180deg);

    }


    .memory-front,
    .memory-back {

      position: absolute;

      inset: 0;

      display: flex;
      align-items: center;
      justify-content: center;

      border-radius: 9px;

      backface-visibility:
        hidden;

      -webkit-backface-visibility:
        hidden;
    }


    .memory-front {

      background:
        linear-gradient(
          145deg,
          #171720,
          #0b0b10
        );

      border:
        1px solid #30303b;

      color: #4a4a55;

      font-size: 19px;

      box-shadow:
        inset 0 0 20px
        rgba(255,255,255,.015);
    }


    .memory-front::after {

      content: "?";

      font-size: 24px;

      font-weight: 900;

      color: #30303a;

    }


    .memory-card:hover
    .memory-front {

      border-color:
        #555561;

      color: #666;

    }


    .memory-back {

      transform:
        rotateY(180deg);

      background:
        linear-gradient(
          145deg,
          #151927,
          #0a1119
        );

      border:
        1px solid
        rgba(0,239,255,.35);

      font-size: 29px;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.08);
    }


    .memory-card.matched
    .memory-back {

      border-color:
        rgba(92,255,157,.65);

      box-shadow:
        0 0 20px
        rgba(92,255,157,.18);

      animation:
        matched .4s ease;
    }


    @keyframes matched {

      0% {
        transform:
          rotateY(180deg)
          scale(1);
      }

      50% {
        transform:
          rotateY(180deg)
          scale(1.08);
      }

      100% {
        transform:
          rotateY(180deg)
          scale(1);
      }

    }


    .memory-help {

      position: absolute;

      bottom: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    @media(max-width:600px) {

      .memory-board {

        width: 94vw;

        gap: 6px;

        padding: 9px;

      }


      .memory-hud {

        gap: 10px;

        padding: 8px 10px;

      }


      .memory-hud div {

        min-width: 55px;

      }


      .memory-hud strong {

        font-size: 14px;

      }


      .memory-back {

        font-size: 22px;

      }


      .memory-help {

        bottom: 65px;

      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#memoryBoard"
    );

  const score1Text =
    container.querySelector(
      "#memoryScore1"
    );

  const score2Text =
    container.querySelector(
      "#memoryScore2"
    );

  const movesText =
    container.querySelector(
      "#memoryMoves"
    );


  /* =====================================
     CARD DATA
  ===================================== */

  const symbols = [

    "🚀",
    "👾",
    "🎮",
    "⚡",
    "🔥",
    "💎",
    "👽",
    "🌙"

  ];


  let cards = [];


  symbols.forEach(
    symbol => {

      cards.push(symbol);
      cards.push(symbol);

    }
  );


  /* =====================================
     SHUFFLE
  ===================================== */

  function shuffle(
    array
  ) {

    for (
      let i =
        array.length - 1;

      i > 0;

      i--
    ) {

      const j =
        Math.floor(
          Math.random() *
          (i + 1)
        );


      [
        array[i],
        array[j]
      ] = [
        array[j],
        array[i]
      ];

    }


    return array;

  }


  shuffle(cards);


  /* =====================================
     STATE
  ===================================== */

  let flipped = [];

  let matched = 0;

  let moves = 0;

  let score1 = 0;

  let score2 = 0;

  let currentPlayer = 1;

  let locked = false;

  let running = true;


  /* =====================================
     CREATE BOARD
  ===================================== */

  cards.forEach(
    (symbol, index) => {

      const card =
        document.createElement(
          "button"
        );

      card.className =
        "memory-card";

      card.type =
        "button";


      card.innerHTML = `

        <div
          class="memory-card-inner"
        >

          <div
            class="memory-front"
          ></div>

          <div
            class="memory-back"
          >
            ${symbol}
          </div>

        </div>

      `;


      card.dataset.symbol =
        symbol;

      card.dataset.index =
        index;


      card.addEventListener(
        "click",
        () => {

          flipCard(
            card
          );

        }
      );


      board.appendChild(
        card
      );

    }
  );


  /* =====================================
     UPDATE SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      score2;

    movesText.textContent =
      moves;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     FLIP CARD
  ===================================== */

  function flipCard(
    card
  ) {

    if (
      !running ||
      getPaused() ||
      locked ||
      card.classList.contains(
        "flipped"
      ) ||
      card.classList.contains(
        "matched"
      )
    ) {

      return;

    }


    card.classList.add(
      "flipped"
    );


    flipped.push(
      card
    );


    if (
      flipped.length === 2
    ) {

      checkPair();

    }

  }


  /* =====================================
     CHECK PAIR
  ===================================== */

  function checkPair() {

    locked = true;

    moves++;


    const first =
      flipped[0];

    const second =
      flipped[1];


    const same =
      first.dataset.symbol ===
      second.dataset.symbol;


    if (
      same
    ) {

      setTimeout(
        () => {

          first.classList.add(
            "matched"
          );

          second.classList.add(
            "matched"
          );


          if (
            mode === 1
          ) {

            score1 += 10;

          } else {

            if (
              currentPlayer === 1
            ) {

              score1 += 10;

            } else {

              score2 += 10;

            }

          }


          matched++;


          flipped = [];

          locked = false;


          updateScore();


          if (
            matched ===
            symbols.length
          ) {

            finish();

          }

        },
        400
      );


    } else {

      setTimeout(
        () => {

          first.classList.remove(
            "flipped"
          );

          second.classList.remove(
            "flipped"
          );


          /*
            In 2-player mode,
            turn changes after
            an incorrect pair.
          */

          if (
            mode === 2
          ) {

            currentPlayer =
              currentPlayer === 1
                ? 2
                : 1;

          }


          flipped = [];

          locked = false;


          updateScore();

        },
        750
      );

    }


    updateScore();

  }


  /* =====================================
     FINISH
  ===================================== */

  function finish() {

    if (!running)
      return;


    running = false;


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
      500
    );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown() {

    /*
      Memory game is primarily
      mouse/touch based.

      Keyboard support can be
      added later.
    */

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Cards are tapped directly
      on mobile.

      The global mobile buttons
      are intentionally unused.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Card state remains unchanged
      while paused.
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


  return {

    keydown,

    control,

    pause,

    destroy

  };

}