/* =========================================
   NEON MINESWEEPER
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
    <div class="mine-game">

      <div class="mine-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="mineScore1">0</strong>
        </div>

        <div>
          <small>MINES</small>
          <strong id="mineCount">10</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "TIME"}
          </small>
          <strong id="mineScore2">
            ${mode === 2 ? "0" : "0"}
          </strong>
        </div>

      </div>

      <div
        id="mineBoard"
        class="mine-board"
      ></div>

      <div
        id="mineMessage"
        class="mine-message"
      >
        CLICK TO REVEAL • RIGHT CLICK TO FLAG
      </div>

      <div class="mine-help">
        CLEAR ALL SAFE CELLS
      </div>

    </div>
  `;


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement("style");

  style.textContent = `

    .mine-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #121a2b,
          #050608 75%
        );
    }


    .mine-hud {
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


    .mine-hud div {
      min-width: 70px;
    }


    .mine-hud small {
      display: block;

      color: #59697b;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .mine-hud strong {
      display: block;

      margin-top: 4px;

      color: #00efff;

      font-size: 17px;
    }


    .mine-board {
      position: absolute;

      top: 85px;
      left: 50%;

      transform:
        translateX(-50%);

      display: grid;

      grid-template-columns:
        repeat(10, 38px);

      grid-template-rows:
        repeat(10, 38px);

      gap: 3px;

      padding: 7px;

      background:
        #080b12;

      border:
        1px solid #263346;

      box-shadow:
        0 0 25px
        rgba(0,239,255,.08);
    }


    .mine-cell {
      width: 38px;
      height: 38px;

      display: flex;

      align-items: center;
      justify-content: center;

      border:
        1px solid #283445;

      border-radius: 3px;

      background:
        linear-gradient(
          135deg,
          #141b27,
          #0a0f18
        );

      color: #00efff;

      font-size: 13px;

      font-weight: 900;

      cursor: pointer;

      user-select: none;

      transition:
        .1s;
    }


    .mine-cell:hover {
      border-color:
        #00efff;

      box-shadow:
        inset 0 0 10px
        rgba(0,239,255,.12);
    }


    .mine-cell.revealed {
      cursor: default;

      background:
        #080c13;

      border-color:
        #182331;
    }


    .mine-cell.flagged {
      color: #ffe600;

      border-color:
        #ffe600;

      box-shadow:
        0 0 8px
        rgba(255,230,0,.2);
    }


    .mine-cell.mine {
      background:
        radial-gradient(
          circle,
          #ff4e9b,
          #7b0b43
        );

      color: white;

      border-color:
        #ff147d;

      box-shadow:
        0 0 15px
        rgba(255,20,125,.7);
    }


    .mine-number-1 {
      color: #00efff;
    }


    .mine-number-2 {
      color: #5cff9d;
    }


    .mine-number-3 {
      color: #ffe600;
    }


    .mine-number-4 {
      color: #ff7b00;
    }


    .mine-number-5,
    .mine-number-6,
    .mine-number-7,
    .mine-number-8 {
      color: #ff147d;
    }


    .mine-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 40;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .mine-help {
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

      .mine-board {
        grid-template-columns:
          repeat(10, 27px);

        grid-template-rows:
          repeat(10, 27px);

        gap: 2px;

        padding: 5px;
      }


      .mine-cell {
        width: 27px;
        height: 27px;

        font-size: 10px;
      }


      .mine-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .mine-hud div {
        min-width: 55px;
      }


      .mine-hud strong {
        font-size: 14px;
      }


      .mine-message {
        bottom: 85px;
      }


      .mine-help {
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
      "#mineBoard"
    );

  const score1Text =
    container.querySelector(
      "#mineScore1"
    );

  const score2Text =
    container.querySelector(
      "#mineScore2"
    );

  const mineCountText =
    container.querySelector(
      "#mineCount"
    );

  const message =
    container.querySelector(
      "#mineMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  const rows = 10;
  const cols = 10;
  const mineTotal = 10;

  let running = true;

  let score1 = 0;
  let score2 = 0;

  let flags = 0;
  let revealed = 0;

  let currentPlayer = 1;

  let cells = [];


  /* =====================================
     CREATE BOARD
  ===================================== */

  function createBoard() {

    board.innerHTML =
      "";

    cells = [];

    flags = 0;
    revealed = 0;


    for (
      let r = 0;
      r < rows;
      r++
    ) {

      for (
        let c = 0;
        c < cols;
        c++
      ) {

        cells.push({

          row: r,

          col: c,

          mine: false,

          number: 0,

          revealed: false,

          flagged: false,

          element: null

        });

      }

    }


    placeMines();

    calculateNumbers();


    cells.forEach(
      cell => {

        const element =
          document.createElement(
            "div"
          );

        element.className =
          "mine-cell";


        element.dataset.row =
          cell.row;

        element.dataset.col =
          cell.col;


        element.addEventListener(
          "click",
          () => {

            revealCell(
              cell
            );

          }
        );


        element.addEventListener(
          "contextmenu",
          event => {

            event.preventDefault();

            flagCell(
              cell
            );

          }
        );


        /*
          Touch long-press
          is intentionally not used.
          Mobile can use normal taps.
        */


        cell.element =
          element;


        board.appendChild(
          element
        );

      }
    );

  }


  /* =====================================
     PLACE MINES
  ===================================== */

  function placeMines() {

    let placed = 0;


    while (
      placed <
      mineTotal
    ) {

      const index =
        Math.floor(
          Math.random() *
          cells.length
        );


      if (
        cells[index].mine
      ) {

        continue;

      }


      cells[index].mine =
        true;

      placed++;

    }

  }


  /* =====================================
     CALCULATE NUMBERS
  ===================================== */

  function calculateNumbers() {

    cells.forEach(
      cell => {

        if (
          cell.mine
        ) {

          return;

        }


        const neighbors =
          getNeighbors(
            cell
          );


        cell.number =
          neighbors.filter(
            neighbor =>
              neighbor.mine
          ).length;

      }
    );

  }


  /* =====================================
     NEIGHBORS
  ===================================== */

  function getNeighbors(
    cell
  ) {

    const result = [];


    for (
      let dr = -1;
      dr <= 1;
      dr++
    ) {

      for (
        let dc = -1;
        dc <= 1;
        dc++
      ) {

        if (
          dr === 0 &&
          dc === 0
        ) {

          continue;

        }


        const nr =
          cell.row + dr;

        const nc =
          cell.col + dc;


        if (
          nr < 0 ||
          nr >= rows ||
          nc < 0 ||
          nc >= cols
        ) {

          continue;

        }


        result.push(
          cells[
            nr * cols + nc
          ]
        );

      }

    }


    return result;

  }


  /* =====================================
     REVEAL
  ===================================== */

  function revealCell(
    cell
  ) {

    if (
      !running ||
      getPaused() ||
      cell.revealed ||
      cell.flagged
    ) {

      return;

    }


    if (
      cell.mine
    ) {

      cell.revealed =
        true;

      cell.element.classList.add(
        "revealed",
        "mine"
      );

      cell.element.textContent =
        "✦";


      revealAllMines();

      message.textContent =
        "MINE HIT";


      setTimeout(
        () => {

          finish(
            0
          );

        },
        700
      );

      return;

    }


    revealSafeCell(
      cell
    );


    /*
      In 2P mode,
      turns alternate after
      every successful reveal.
    */

    if (
      mode === 2
    ) {

      currentPlayer =
        currentPlayer === 1
          ? 2
          : 1;

    }


    updateScore();


    if (
      revealed >=
      rows *
        cols -
        mineTotal
    ) {

      win();

    }

  }


  /* =====================================
     SAFE REVEAL
  ===================================== */

  function revealSafeCell(
    cell
  ) {

    if (
      cell.revealed ||
      cell.flagged ||
      cell.mine
    ) {

      return;

    }


    cell.revealed =
      true;

    revealed++;


    cell.element.classList.add(
      "revealed"
    );


    if (
      cell.number > 0
    ) {

      cell.element.textContent =
        cell.number;


      cell.element.classList.add(
        `mine-number-${cell.number}`
      );

      return;

    }


    /*
      Empty cell:
      automatically reveal
      nearby safe cells.
    */

    const neighbors =
      getNeighbors(
        cell
      );


    neighbors.forEach(
      neighbor => {

        if (
          !neighbor.revealed &&
          !neighbor.mine &&
          !neighbor.flagged
        ) {

          revealSafeCell(
            neighbor
          );

        }

      }
    );

  }


  /* =====================================
     FLAG
  ===================================== */

  function flagCell(
    cell
  ) {

    if (
      !running ||
      getPaused() ||
      cell.revealed
    ) {

      return;

    }


    if (
      !cell.flagged &&
      flags >= mineTotal
    ) {

      return;

    }


    cell.flagged =
      !cell.flagged;


    if (
      cell.flagged
    ) {

      flags++;

      cell.element.classList.add(
        "flagged"
      );

      cell.element.textContent =
        "⚑";

    } else {

      flags--;

      cell.element.classList.remove(
        "flagged"
      );

      cell.element.textContent =
        "";

    }


    mineCountText.textContent =
      mineTotal -
      flags;

  }


  /* =====================================
     REVEAL MINES
  ===================================== */

  function revealAllMines() {

    cells.forEach(
      cell => {

        if (
          !cell.mine
        ) {

          return;

        }


        cell.element.classList.add(
          "mine",
          "revealed"
        );

        cell.element.textContent =
          "✦";

      }
    );

  }


  /* =====================================
     SCORE
  ===================================== */

  function updateScore() {

    /*
      Every revealed safe cell
      gives 1 point.
    */

    if (
      mode === 1
    ) {

      score1 =
        revealed;

    }


    score1Text.textContent =
      score1;


    score2Text.textContent =
      mode === 2
        ? score2
        : revealed;


    mineCountText.textContent =
      mineTotal -
      flags;


    setScore(
      score1,
      score2
    );

  }


  /* =====================================
     WIN
  ===================================== */

  function win() {

    if (
      !running
    ) {

      return;

    }


    running = false;


    /*
      Bonus for clearing board.
    */

    if (
      mode === 1
    ) {

      score1 += 50;

    } else {

      if (
        currentPlayer === 1
      ) {

        score1 += 50;

      } else {

        score2 += 50;

      }

    }


    updateScore();


    message.textContent =
      "BOARD CLEARED";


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
      800
    );

  }


  /* =====================================
     GAME OVER
  ===================================== */

  function finish(
    finalScore
  ) {

    if (
      !running
    ) {

      return;

    }


    running = false;


    setScore(
      score1,
      score2
    );


    setTimeout(
      () => {

        gameOver(
          finalScore
        );

      },
      100
    );

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    /*
      Minesweeper is primarily
      mouse/touch based.
    */

  }


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    /*
      Mobile users can
      directly tap cells.
    */

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    /*
      Board state remains unchanged.
    */

  }


  /* =====================================
     DESTROY
  ===================================== */

  function destroy() {

    running = false;

    cells.forEach(
      cell => {

        if (
          cell.element
        ) {

          cell.element.onclick =
            null;

        }

      }
    );

  }


  /* =====================================
     START
  ===================================== */

  createBoard();

  updateScore();


  return {

    keydown,

    control,

    pause,

    destroy

  };

}