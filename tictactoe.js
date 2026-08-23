/* =========================================
   NEON TIC-TAC-TOE
   1 PLAYER = VS AI
   2 PLAYERS = LOCAL
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="ttt-game">

      <div class="ttt-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="tttP1">X</strong>
        </div>

        <div class="ttt-turn">
          <small>TURN</small>
          <strong id="tttTurn">
            PLAYER 1
          </strong>
        </div>

        <div>
          <small>
            ${mode === 1 ? "AI" : "PLAYER 2"}
          </small>
          <strong id="tttP2">O</strong>
        </div>

      </div>


      <div
        id="tttBoard"
        class="ttt-board"
      ></div>


      <div class="ttt-message" id="tttMessage">
        PLAYER 1 STARTS
      </div>


      <div class="ttt-help">

        ${
          mode === 1
            ? "BEAT THE AI"
            : "PLAYER 1 VS PLAYER 2"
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

    .ttt-game {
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
          #111c2b,
          #050608 70%
        );
    }


    .ttt-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 20;

      display: flex;
      align-items: center;

      gap: 35px;

      padding: 10px 20px;

      background:
        rgba(5,5,8,.9);

      border:
        1px solid #292f3a;

      border-radius: 8px;

      text-align: center;
    }


    .ttt-hud div {
      min-width: 75px;
    }


    .ttt-hud small {
      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .ttt-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 18px;
    }


    .ttt-turn strong {
      color: #ffe600;

      font-size: 10px;
    }


    .ttt-board {
      width:
        min(430px, 86vw);

      aspect-ratio: 1 / 1;

      display: grid;

      grid-template-columns:
        repeat(3, 1fr);

      gap: 9px;

      padding: 10px;

      background:
        rgba(255,255,255,.025);

      border:
        1px solid #29323a;

      border-radius: 12px;

      box-shadow:
        0 25px 80px
        rgba(0,0,0,.5);
    }


    .ttt-cell {
      border: 1px solid #303942;

      border-radius: 8px;

      background:
        linear-gradient(
          145deg,
          #11161c,
          #080b0f
        );

      color: white;

      font-size:
        clamp(40px, 9vw, 68px);

      font-weight: 900;

      transition:
        .2s;

      cursor: pointer;
    }


    .ttt-cell:hover:not(.used) {

      background:
        #151c23;

      border-color:
        #58636c;

      transform:
        scale(.98);

    }


    .ttt-cell.x {

      color: #00efff;

      text-shadow:
        0 0 20px
        rgba(0,239,255,.7);

    }


    .ttt-cell.o {

      color: #ff147d;

      text-shadow:
        0 0 20px
        rgba(255,20,125,.7);

    }


    .ttt-cell.win {

      border-color:
        #5cff9d;

      box-shadow:
        0 0 25px
        rgba(92,255,157,.25);

      animation:
        tttWin .45s
        ease-in-out infinite
        alternate;

    }


    @keyframes tttWin {

      from {
        transform: scale(1);
      }

      to {
        transform: scale(.96);
      }

    }


    .ttt-message {

      position: absolute;

      left: 50%;
      bottom: 48px;

      transform:
        translateX(-50%);

      color: #666;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .ttt-help {

      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      color: #3f454b;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    @media(max-width:600px) {

      .ttt-hud {

        gap: 10px;

        padding:
          8px 10px;

      }


      .ttt-hud div {

        min-width: 55px;

      }


      .ttt-hud strong {

        font-size: 14px;

      }


      .ttt-message {

        bottom: 70px;

      }


      .ttt-help {

        bottom: 48px;

      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const board =
    container.querySelector(
      "#tttBoard"
    );

  const turnText =
    container.querySelector(
      "#tttTurn"
    );

  const message =
    container.querySelector(
      "#tttMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let cells =
    Array(9).fill("");

  let currentPlayer = "X";

  let running = true;

  let aiThinking = false;

  let p1Wins = 0;

  let p2Wins = 0;


  /* =====================================
     WIN COMBINATIONS
  ===================================== */

  const winningLines = [

    [0, 1, 2],

    [3, 4, 5],

    [6, 7, 8],

    [0, 3, 6],

    [1, 4, 7],

    [2, 5, 8],

    [0, 4, 8],

    [2, 4, 6]

  ];


  /* =====================================
     CREATE BOARD
  ===================================== */

  for (
    let i = 0;
    i < 9;
    i++
  ) {

    const cell =
      document.createElement(
        "button"
      );

    cell.className =
      "ttt-cell";

    cell.type =
      "button";

    cell.dataset.index =
      i;

    cell.addEventListener(
      "click",
      () => {

        playerMove(i);

      }
    );


    board.appendChild(
      cell
    );

  }


  /* =====================================
     BOARD ELEMENTS
  ===================================== */

  const cellElements =
    [...board.children];


  /* =====================================
     UPDATE BOARD
  ===================================== */

  function render() {

    cellElements.forEach(
      (cell, index) => {

        cell.textContent =
          cells[index];

        cell.classList.remove(
          "x",
          "o"
        );


        if (
          cells[index] === "X"
        ) {

          cell.classList.add(
            "x"
          );

        }


        if (
          cells[index] === "O"
        ) {

          cell.classList.add(
            "o"
          );

        }


        cell.classList.toggle(
          "used",
          cells[index] !== ""
        );

      }
    );


    turnText.textContent =
      currentPlayer === "X"
        ? "PLAYER 1"
        : mode === 1
          ? "AI"
          : "PLAYER 2";

  }


  /* =====================================
     CHECK WIN
  ===================================== */

  function getWinner(
    boardState
  ) {

    for (
      const line of
      winningLines
    ) {

      const [
        a,
        b,
        c
      ] = line;


      if (
        boardState[a] &&
        boardState[a] ===
          boardState[b] &&
        boardState[a] ===
          boardState[c]
      ) {

        return {

          winner:
            boardState[a],

          line

        };

      }

    }


    if (
      boardState.every(
        cell => cell !== ""
      )
    ) {

      return {

        winner: "draw",

        line: []

      };

    }


    return null;

  }


  /* =====================================
     PLAYER MOVE
  ===================================== */

  function playerMove(
    index
  ) {

    if (
      !running ||
      getPaused() ||
      aiThinking
    ) {

      return;

    }


    if (
      cells[index] !== ""
    ) {

      return;

    }


    /*
      In both modes Player 1
      uses X.
    */

    if (
      currentPlayer !== "X"
    ) {

      return;

    }


    cells[index] =
      "X";


    render();


    const result =
      getWinner(
        cells
      );


    if (
      result
    ) {

      finish(
        result
      );

      return;

    }


    currentPlayer =
      "O";


    render();


    /*
      AI turn.
    */

    if (
      mode === 1
    ) {

      aiThinking = true;


      setTimeout(
        () => {

          aiMove();

        },
        400
      );

    }

  }


  /* =====================================
     PLAYER 2 MOVE
  ===================================== */

  function player2Move(
    index
  ) {

    if (
      mode !== 2 ||
      !running ||
      getPaused() ||
      aiThinking
    ) {

      return;

    }


    if (
      currentPlayer !== "O" ||
      cells[index] !== ""
    ) {

      return;

    }


    cells[index] =
      "O";


    render();


    const result =
      getWinner(
        cells
      );


    if (
      result
    ) {

      finish(
        result
      );

      return;

    }


    currentPlayer =
      "X";


    render();

  }


  /* =====================================
     AI MOVE
  ===================================== */

  function aiMove() {

    if (
      !running ||
      getPaused()
    ) {

      aiThinking = false;

      return;

    }


    /*
      1. Try to win.
      2. Block Player 1.
      3. Take center.
      4. Take corner.
      5. Random move.
    */

    let move =
      findBestMove(
        "O"
      );


    if (
      move === -1
    ) {

      move =
        findBestMove(
          "X"
        );

    }


    if (
      move === -1 &&
      cells[4] === ""
    ) {

      move = 4;

    }


    if (
      move === -1
    ) {

      const corners =
        [
          0,
          2,
          6,
          8
        ].filter(
          i =>
            cells[i] === ""
        );


      if (
        corners.length
      ) {

        move =
          corners[
            Math.floor(
              Math.random() *
              corners.length
            )
          ];

      }

    }


    if (
      move === -1
    ) {

      const empty =
        cells
          .map(
            (value, i) =>
              value === ""
                ? i
                : -1
          )
          .filter(
            i => i !== -1
          );


      if (
        empty.length
      ) {

        move =
          empty[
            Math.floor(
              Math.random() *
              empty.length
            )
          ];

      }

    }


    if (
      move !== -1
    ) {

      cells[move] =
        "O";

    }


    aiThinking = false;


    render();


    const result =
      getWinner(
        cells
      );


    if (
      result
    ) {

      finish(
        result
      );

      return;

    }


    currentPlayer =
      "X";


    render();

  }


  /* =====================================
     FIND WINNING MOVE
  ===================================== */

  function findBestMove(
    player
  ) {

    for (
      let i = 0;
      i < 9;
      i++
    ) {

      if (
        cells[i] !== ""
      ) {

        continue;

      }


      const test =
        [...cells];


      test[i] =
        player;


      const result =
        getWinner(
          test
        );


      if (
        result &&
        result.winner ===
        player
      ) {

        return i;

      }

    }


    return -1;

  }


  /* =====================================
     FINISH
  ===================================== */

  function finish(
    result
  ) {

    if (
      !running
    ) {

      return;

    }


    running = false;


    /*
      Highlight winning cells.
    */

    if (
      result.line &&
      result.line.length
    ) {

      result.line.forEach(
        index => {

          cellElements[
            index
          ].classList.add(
            "win"
          );

        }
      );

    }


    if (
      result.winner ===
      "X"
    ) {

      p1Wins++;

      message.textContent =
        "PLAYER 1 WINS";

    }


    else if (
      result.winner ===
      "O"
    ) {

      p2Wins++;

      message.textContent =
        mode === 1
          ? "AI WINS"
          : "PLAYER 2 WINS";

    }


    else {

      message.textContent =
        "DRAW";

    }


    setScore(
      p1Wins,
      p2Wins
    );


    /*
      Give the result time
      to display.
    */

    setTimeout(
      () => {

        const finalScore =
          result.winner ===
          "X"
            ? p1Wins
            : p2Wins;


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

    /*
      Number keys 1-9 can
      select board positions.
    */

    const key =
      event.key;


    if (
      key >= "1" &&
      key <= "9"
    ) {

      const index =
        Number(key) - 1;


      if (
        mode === 1
      ) {

        playerMove(
          index
        );

      } else {

        if (
          currentPlayer ===
          "X"
        ) {

          playerMove(
            index
          );

        } else {

          player2Move(
            index
          );

        }

      }

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control() {

    /*
      Board itself is touch
      enabled.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      State remains unchanged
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

  render();


  setScore(
    0,
    0
  );


  return {

    keydown,

    control,

    pause,

    destroy

  };

}