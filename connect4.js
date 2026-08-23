/* =========================================
   NEON CONNECT 4
   2 PLAYER
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="connect4-game">

      <div class="connect4-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="connect4Score1">0</strong>
        </div>

        <div>
          <small>TURN</small>
          <strong id="connect4Turn">P1</strong>
        </div>

        <div>
          <small>PLAYER 2</small>
          <strong id="connect4Score2">0</strong>
        </div>

      </div>


      <div
        id="connect4Board"
        class="connect4-board"
      ></div>


      <div
        id="connect4Message"
        class="connect4-message"
      >
        PLAYER 1 — DROP A DISC
      </div>


      <div class="connect4-help">
        CLICK A COLUMN • 4 IN A ROW WINS
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .connect4-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #151a2c,
          #050608 75%
        );
    }


    .connect4-hud {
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
        1px solid #293747;

      border-radius: 8px;

      text-align: center;
    }


    .connect4-hud div {
      min-width: 70px;
    }


    .connect4-hud small {
      display: block;

      color: #59697a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .connect4-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .connect4-board {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -45%);

      display: grid;

      grid-template-columns:
        repeat(7, 52px);

      grid-template-rows:
        repeat(6, 52px);

      gap: 7px;

      padding: 12px;

      background:
        linear-gradient(
          135deg,
          #081b2a,
          #07101a
        );

      border:
        1px solid #24506a;

      border-radius: 12px;

      box-shadow:
        0 0 35px
        rgba(0,239,255,.12);
    }


    .connect4-cell {
      width: 52px;
      height: 52px;

      display: flex;

      align-items: center;
      justify-content: center;

      border-radius: 50%;

      cursor: pointer;

      background:
        radial-gradient(
          circle at 35% 30%,
          #1b2634,
          #05080c 65%
        );

      box-shadow:
        inset 0 3px 7px
        rgba(0,0,0,.8);
    }


    .connect4-cell.p1 {
      background:
        radial-gradient(
          circle at 35% 30%,
          #fff,
          #00efff 20%,
          #007987 55%,
          #00363d
        );

      box-shadow:
        0 0 15px
        rgba(0,239,255,.65);
    }


    .connect4-cell.p2 {
      background:
        radial-gradient(
          circle at 35% 30%,
          #fff,
          #ff4e9b 20%,
          #a30951 55%,
          #43041f
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.65);
    }


    .connect4-cell.win {
      animation:
        connectWin .35s
        infinite alternate;
    }


    @keyframes connectWin {

      from {
        transform: scale(1);
      }

      to {
        transform: scale(1.12);
      }

    }


    .connect4-message {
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


    .connect4-help {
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

      .connect4-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .connect4-hud div {
        min-width: 55px;
      }


      .connect4-hud strong {
        font-size: 14px;
      }


      .connect4-board {
        grid-template-columns:
          repeat(7, 37px);

        grid-template-rows:
          repeat(6, 37px);

        gap: 4px;

        padding: 8px;
      }


      .connect4-cell {
        width: 37px;
        height: 37px;
      }


      .connect4-message {
        bottom: 85px;
      }


      .connect4-help {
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
      "#connect4Board"
    );

  const score1Text =
    container.querySelector(
      "#connect4Score1"
    );

  const score2Text =
    container.querySelector(
      "#connect4Score2"
    );

  const turnText =
    container.querySelector(
      "#connect4Turn"
    );

  const message =
    container.querySelector(
      "#connect4Message"
    );


  /* =====================================
     STATE
  ===================================== */

  const rows = 6;
  const cols = 7;

  let grid = [];

  let currentPlayer = 1;

  let score1 = 0;
  let score2 = 0;

  let running = true;

  let gameFinished = false;


  /* =====================================
     CREATE GRID
  ===================================== */

  function createGrid() {

    grid = [];

    board.innerHTML = "";


    for (
      let r = 0;
      r < rows;
      r++
    ) {

      grid[r] = [];


      for (
        let c = 0;
        c < cols;
        c++
      ) {

        grid[r][c] = 0;


        const cell =
          document.createElement(
            "div"
          );


        cell.className =
          "connect4-cell";


        cell.dataset.row =
          r;

        cell.dataset.col =
          c;


        cell.addEventListener(
          "click",
          () => {

            dropDisc(c);

          }
        );


        board.appendChild(
          cell
        );

      }

    }

  }


  /* =====================================
     GET CELL
  ===================================== */

  function getCell(
    row,
    col
  ) {

    return board.querySelector(
      `[data-row="${row}"][data-col="${col}"]`
    );

  }


  /* =====================================
     DROP DISC
  ===================================== */

  function dropDisc(
    col
  ) {

    if (
      !running ||
      gameFinished ||
      getPaused()
    ) {

      return;

    }


    /*
      Find lowest empty row.
    */

    let row = -1;


    for (
      let r =
        rows - 1;

      r >= 0;

      r--
    ) {

      if (
        grid[r][col] === 0
      ) {

        row = r;

        break;

      }

    }


    /*
      Column full.
    */

    if (
      row === -1
    ) {

      message.textContent =
        "COLUMN FULL";

      return;

    }


    grid[row][col] =
      currentPlayer;


    const cell =
      getCell(
        row,
        col
      );


    cell.classList.add(
      currentPlayer === 1
        ? "p1"
        : "p2"
    );


    /*
      Check winner.
    */

    const winningCells =
      checkWinner(
        row,
        col,
        currentPlayer
      );


    if (
      winningCells.length >= 4
    ) {

      finishWinner(
        currentPlayer,
        winningCells
      );

      return;

    }


    /*
      Check draw.
    */

    if (
      isBoardFull()
    ) {

      finishDraw();

      return;

    }


    /*
      Change turn.
    */

    currentPlayer =
      currentPlayer === 1
        ? 2
        : 1;


    updateTurn();

  }


  /* =====================================
     CHECK WINNER
  ===================================== */

  function checkWinner(
    row,
    col,
    player
  ) {

    const directions = [

      [0, 1],

      [1, 0],

      [1, 1],

      [1, -1]

    ];


    let bestLine = [];


    for (
      const [
        dr,
        dc
      ] of directions
    ) {

      let line = [
        [row, col]
      ];


      /*
        Forward.
      */

      let r =
        row + dr;

      let c =
        col + dc;


      while (
        r >= 0 &&
        r < rows &&
        c >= 0 &&
        c < cols &&
        grid[r][c] === player
      ) {

        line.push([
          r,
          c
        ]);

        r += dr;
        c += dc;

      }


      /*
        Backward.
      */

      r =
        row - dr;

      c =
        col - dc;


      while (
        r >= 0 &&
        r < rows &&
        c >= 0 &&
        c < cols &&
        grid[r][c] === player
      ) {

        line.push([
          r,
          c
        ]);

        r -= dr;
        c -= dc;

      }


      if (
        line.length >
        bestLine.length
      ) {

        bestLine =
          line;

      }

    }


    return bestLine;

  }


  /* =====================================
     FULL BOARD
  ===================================== */

  function isBoardFull() {

    for (
      let c = 0;
      c < cols;
      c++
    ) {

      if (
        grid[0][c] === 0
      ) {

        return false;

      }

    }


    return true;

  }


  /* =====================================
     WIN
  ===================================== */

  function finishWinner(
    player,
    winningCells
  ) {

    gameFinished = true;

    running = false;


    winningCells.forEach(
      ([r, c]) => {

        const cell =
          getCell(
            r,
            c
          );


        cell.classList.add(
          "win"
        );

      }
    );


    if (
      player === 1
    ) {

      score1 += 100;

    } else {

      score2 += 100;

    }


    message.textContent =
      `PLAYER ${player} WINS`;


    updateScore();


    const finalScore =
      Math.max(
        score1,
        score2
      );


    setTimeout(
      () => {

        gameOver(
          finalScore
        );

      },
      1000
    );

  }


  /* =====================================
     DRAW
  ===================================== */

  function finishDraw() {

    gameFinished = true;

    running = false;


    message.textContent =
      "DRAW GAME";


    setTimeout(
      () => {

        gameOver(
          Math.max(
            score1,
            score2
          )
        );

      },
      800
    );

  }


  /* =====================================
     TURN
  ===================================== */

  function updateTurn() {

    turnText.textContent =
      `P${currentPlayer}`;


    turnText.style.color =
      currentPlayer === 1
        ? "#00efff"
        : "#ff147d";


    message.textContent =
      `PLAYER ${currentPlayer} — DROP A DISC`;

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    score1Text.textContent =
      score1;

    score2Text.textContent =
      score2;


    setScore(
      score1,
      score2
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


    /*
      Number keys 1-7
      select columns.
    */

    if (
      number >= 1 &&
      number <= 7
    ) {

      dropDisc(
        number - 1
      );

    }


    /*
      Arrow keys.
    */

    if (
      event.key ===
      "ArrowLeft"
    ) {

      event.preventDefault();

      message.textContent =
        "MOVE LEFT";

    }


    if (
      event.key ===
      "ArrowRight"
    ) {

      event.preventDefault();

      message.textContent =
        "MOVE RIGHT";

    }

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Mobile users simply
      tap a column.
    */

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
     DESTROY
  ===================================== */

  function destroy() {

    running = false;

    gameFinished = true;

  }


  /* =====================================
     START
  ===================================== */

  createGrid();

  updateScore();

  updateTurn();


  return {

    keydown,

    control,

    pause,

    destroy

  };

}