/* =========================================
   NEON ARENA
   1 PLAYER = VS AI
   2 PLAYERS = LOCAL BATTLE
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  container.innerHTML = `
    <div class="arena-game">

      <div class="arena-hud">

        <div class="fighter-info blue-info">
          <small>PLAYER 1</small>

          <div class="health">
            <div id="p1Health"></div>
          </div>

          <strong id="p1Score">0</strong>
        </div>

        <div class="arena-round">
          ROUND <b id="round">1</b>
        </div>

        <div class="fighter-info pink-info">
          <small>
            ${mode === 1 ? "AI" : "PLAYER 2"}
          </small>

          <div class="health">
            <div id="p2Health"></div>
          </div>

          <strong id="p2Score">0</strong>
        </div>

      </div>


      <div
        id="arena"
        class="arena"
      >

        <div class="arena-floor"></div>

        <div
          id="player1"
          class="fighter fighter-one"
        >
          <div class="fighter-head"></div>
          <div class="fighter-body"></div>
          <div class="fighter-arm"></div>
        </div>

        <div
          id="player2"
          class="fighter fighter-two"
        >
          <div class="fighter-head"></div>
          <div class="fighter-body"></div>
          <div class="fighter-arm"></div>
        </div>

        <div
          id="hitEffect"
          class="hit-effect"
        ></div>

      </div>


      <div class="arena-help">

        <span>
          W A S D
        </span>
        MOVE P1

        <b>•</b>

        <span>
          SPACE
        </span>
        ATTACK

        <b>•</b>

        ${
          mode === 1
            ? "AI"
            : "ARROWS + ENTER P2"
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

    .arena-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 30%,
          #22132b,
          #08070c 68%
        );
    }


    .arena-game::before {
      content: "";

      position: absolute;

      inset: 0;

      background:
        linear-gradient(
          90deg,
          transparent 49.8%,
          rgba(255,255,255,.04) 50%,
          transparent 50.2%
        );

      pointer-events: none;
    }


    .arena-hud {
      position: absolute;

      top: 16px;
      left: 50%;

      transform:
        translateX(-50%);

      width:
        min(850px, 90%);

      display: grid;

      grid-template-columns:
        1fr auto 1fr;

      align-items: center;

      gap: 20px;

      z-index: 30;
    }


    .fighter-info small {
      display: block;

      color: #666;

      font-size: 7px;

      letter-spacing: 2px;

      margin-bottom: 5px;
    }


    .fighter-info strong {
      display: block;

      margin-top: 5px;

      font-size: 13px;
    }


    .pink-info {
      text-align: right;
    }


    .health {
      width: 100%;

      height: 8px;

      overflow: hidden;

      background: #202028;

      border: 1px solid #33333d;

      border-radius: 4px;
    }


    .health div {
      width: 100%;

      height: 100%;

      transition:
        width .15s;
    }


    .blue-info .health div {
      background: #00efff;

      box-shadow:
        0 0 10px #00efff;
    }


    .pink-info .health div {
      background: #ff147d;

      box-shadow:
        0 0 10px #ff147d;

      margin-left: auto;
    }


    .arena-round {
      color: #555;

      font-size: 8px;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .arena-round b {
      color: white;
    }


    .arena {
      position: absolute;

      left: 50%;
      top: 50%;

      transform:
        translate(-50%, -50%);

      width:
        min(850px, 90%);

      height: 430px;

      overflow: hidden;

      background:
        linear-gradient(
          180deg,
          #10101b,
          #17101a
        );

      border:
        1px solid #302b38;

      box-shadow:
        inset 0 -80px 100px
        rgba(0,0,0,.5);
    }


    .arena::before {
      content: "";

      position: absolute;

      left: 0;
      right: 0;

      top: 20%;

      height: 1px;

      background:
        rgba(255,255,255,.04);

      box-shadow:
        0 100px rgba(255,255,255,.025);
    }


    .arena-floor {
      position: absolute;

      left: -10%;
      right: -10%;

      bottom: -90px;

      height: 220px;

      transform:
        perspective(250px)
        rotateX(55deg);

      background:
        repeating-linear-gradient(
          90deg,
          transparent 0,
          transparent 70px,
          rgba(0,239,255,.08) 71px,
          transparent 72px
        );

      border-top:
        1px solid
        rgba(0,239,255,.18);
    }


    .fighter {
      width: 52px;
      height: 100px;

      position: absolute;

      bottom: 80px;

      z-index: 10;

      transition:
        filter .1s;
    }


    .fighter-head {
      width: 30px;
      height: 30px;

      position: absolute;

      top: 0;
      left: 11px;

      border-radius: 50%;

      background: #d6d6dc;

      border:
        3px solid #22232b;
    }


    .fighter-body {
      width: 40px;
      height: 58px;

      position: absolute;

      left: 6px;
      top: 29px;

      border-radius:
        10px 10px 5px 5px;
    }


    .fighter-arm {
      width: 13px;
      height: 50px;

      position: absolute;

      top: 38px;

      border-radius: 8px;

      transform-origin:
        top center;
    }


    .fighter-one {
      left: 100px;
    }


    .fighter-one .fighter-body {
      background:
        linear-gradient(
          90deg,
          #008a99,
          #00efff
        );

      box-shadow:
        0 0 20px
        rgba(0,239,255,.3);
    }


    .fighter-one .fighter-arm {
      right: -4px;

      background: #00b9c7;

      transform:
        rotate(-25deg);
    }


    .fighter-two {
      right: 100px;
    }


    .fighter-two .fighter-body {
      background:
        linear-gradient(
          90deg,
          #ff147d,
          #a30850
        );

      box-shadow:
        0 0 20px
        rgba(255,20,125,.3);
    }


    .fighter-two .fighter-arm {
      left: -4px;

      background: #cf0b68;

      transform:
        rotate(25deg);
    }


    .fighter.hit {
      filter:
        brightness(3)
        drop-shadow(
          0 0 20px white
        );
    }


    .fighter.attack {
      transform:
        scale(1.08);
    }


    .fighter-one.attack {
      margin-left: 20px;
    }


    .fighter-two.attack {
      margin-right: 20px;
    }


    .hit-effect {
      width: 70px;
      height: 70px;

      position: absolute;

      display: none;

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          white 0%,
          #ffe600 15%,
          #ff147d 35%,
          transparent 70%
        );

      pointer-events: none;

      animation:
        hitAnim .25s ease-out;
    }


    .hit-effect.show {
      display: block;
    }


    @keyframes hitAnim {

      from {
        transform: scale(.3);
        opacity: 1;
      }

      to {
        transform: scale(1.8);
        opacity: 0;
      }

    }


    .arena-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;

      z-index: 20;
    }


    .arena-help span {
      color: #888;
    }


    .arena-help b {
      margin: 0 9px;

      color: #333;
    }


    @media(max-width:600px) {

      .arena {
        width: 94%;
        height: 400px;
      }

      .fighter-one {
        left: 45px;
      }

      .fighter-two {
        right: 45px;
      }

      .arena-help {
        bottom: 65px;

        font-size: 7px;
      }

    }

  `;

  container.appendChild(style);


  /* =====================================
     ELEMENTS
  ===================================== */

  const arena =
    container.querySelector(
      "#arena"
    );

  const p1 =
    container.querySelector(
      "#player1"
    );

  const p2 =
    container.querySelector(
      "#player2"
    );

  const p1Health =
    container.querySelector(
      "#p1Health"
    );

  const p2Health =
    container.querySelector(
      "#p2Health"
    );

  const p1Score =
    container.querySelector(
      "#p1Score"
    );

  const p2Score =
    container.querySelector(
      "#p2Score"
    );

  const hitEffect =
    container.querySelector(
      "#hitEffect"
    );

  const roundText =
    container.querySelector(
      "#round"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let keys = {};

  let animationId = null;

  let lastTime =
    performance.now();


  let p1x = 100;

  let p2x =
    arena.clientWidth - 150;


  let p1hp = 100;

  let p2hp = 100;


  let p1Wins = 0;

  let p2Wins = 0;

  let round = 1;


  let p1AttackCooldown = 0;

  let p2AttackCooldown = 0;

  let aiTimer = 0;


  /* =====================================
     CONSTANTS
  ===================================== */

  const playerWidth = 52;

  const moveSpeed = 5;

  const attackRange = 85;


  /* =====================================
     UPDATE POSITION
  ===================================== */

  function updatePositions() {

    const maxX =
      arena.clientWidth -
      playerWidth;


    p1x =
      Math.max(
        15,
        Math.min(
          maxX,
          p1x
        )
      );


    p2x =
      Math.max(
        15,
        Math.min(
          maxX,
          p2x
        )
      );


    p1.style.left =
      `${p1x}px`;

    p2.style.left =
      `${p2x}px`;

  }


  updatePositions();


  /* =====================================
     UPDATE HUD
  ===================================== */

  function updateHUD() {

    p1Health.style.width =
      `${Math.max(0,p1hp)}%`;

    p2Health.style.width =
      `${Math.max(0,p2hp)}%`;


    p1Score.textContent =
      p1Wins;

    p2Score.textContent =
      p2Wins;


    roundText.textContent =
      round;


    setScore(
      p1Wins,
      p2Wins
    );

  }


  /* =====================================
     MOVE P1
  ===================================== */

  function moveP1(
    direction
  ) {

    if (
      !running ||
      getPaused()
    ) return;


    p1x +=
      direction *
      moveSpeed;


    updatePositions();

  }


  /* =====================================
     MOVE P2
  ===================================== */

  function moveP2(
    direction
  ) {

    if (
      !running ||
      getPaused()
    ) return;


    p2x +=
      direction *
      moveSpeed;


    updatePositions();

  }


  /* =====================================
     HIT EFFECT
  ===================================== */

  function showHit(
    x,
    y
  ) {

    hitEffect.style.left =
      `${x}px`;

    hitEffect.style.top =
      `${y}px`;

    hitEffect.classList.remove(
      "show"
    );


    void hitEffect.offsetWidth;


    hitEffect.classList.add(
      "show"
    );

  }


  /* =====================================
     ATTACK P1
  ===================================== */

  function attackP1() {

    if (
      !running ||
      getPaused()
    ) return;


    if (
      p1AttackCooldown > 0
    ) return;


    p1AttackCooldown =
      35;


    p1.classList.add(
      "attack"
    );


    setTimeout(
      () => {

        p1.classList.remove(
          "attack"
        );

      },
      130
    );


    const distance =
      Math.abs(
        (
          p1x +
          playerWidth / 2
        ) -
        (
          p2x +
          playerWidth / 2
        )
      );


    if (
      distance <=
      attackRange
    ) {

      p2hp -= 15;


      showHit(
        (
          p1x +
          p2x
        ) / 2,
        230
      );


      p2.classList.add(
        "hit"
      );


      setTimeout(
        () => {

          p2.classList.remove(
            "hit"
          );

        },
        120
      );


      if (
        p2hp <= 0
      ) {

        winRound(
          1
        );

      }

    }


    updateHUD();

  }


  /* =====================================
     ATTACK P2
  ===================================== */

  function attackP2() {

    if (
      !running ||
      getPaused()
    ) return;


    if (
      p2AttackCooldown > 0
    ) return;


    p2AttackCooldown =
      35;


    p2.classList.add(
      "attack"
    );


    setTimeout(
      () => {

        p2.classList.remove(
          "attack"
        );

      },
      130
    );


    const distance =
      Math.abs(
        (
          p2x +
          playerWidth / 2
        ) -
        (
          p1x +
          playerWidth / 2
        )
      );


    if (
      distance <=
      attackRange
    ) {

      p1hp -= 15;


      showHit(
        (
          p1x +
          p2x
        ) / 2,
        230
      );


      p1.classList.add(
        "hit"
      );


      setTimeout(
        () => {

          p1.classList.remove(
            "hit"
          );

        },
        120
      );


      if (
        p1hp <= 0
      ) {

        winRound(
          2
        );

      }

    }


    updateHUD();

  }


  /* =====================================
     WIN ROUND
  ===================================== */

  function winRound(
    winner
  ) {

    if (
      winner === 1
    ) {

      p1Wins++;

    } else {

      p2Wins++;

    }


    updateHUD();


    /*
      First to 3 rounds
      wins the match.
    */

    if (
      p1Wins >= 3
    ) {

      running = false;

      gameOver(
        p1Wins
      );

      return;

    }


    if (
      p2Wins >= 3
    ) {

      running = false;

      gameOver(
        p2Wins
      );

      return;

    }


    round++;

    resetRound();

  }


  /* =====================================
     RESET ROUND
  ===================================== */

  function resetRound() {

    p1hp = 100;

    p2hp = 100;


    p1x = 100;

    p2x =
      arena.clientWidth -
      150;


    updatePositions();

    updateHUD();

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    keys[
      event.key.toLowerCase()
    ] = true;


    if (
      event.code ===
      "Space"
    ) {

      event.preventDefault();

      attackP1();

    }


    if (
      event.key ===
      "Enter" &&
      mode === 2
    ) {

      attackP2();

    }

  }


  function keyup(
    event
  ) {

    keys[
      event.key.toLowerCase()
    ] = false;

  }


  window.addEventListener(
    "keyup",
    keyup
  );


  /* =====================================
     MOBILE
  ===================================== */

  function control(
    action
  ) {

    if (
      action ===
      "left"
    ) {

      moveP1(-1);

    }


    if (
      action ===
      "right"
    ) {

      moveP1(1);

    }


    if (
      action ===
      "action"
    ) {

      attackP1();

    }

  }


  /* =====================================
     AI
  ===================================== */

  function updateAI(
    delta
  ) {

    if (
      mode !== 1
    ) return;


    aiTimer +=
      delta;


    const distance =
      p1x - p2x;


    /*
      Move toward player.
    */

    if (
      Math.abs(distance) >
      75
    ) {

      if (
        distance > 0
      ) {

        p2x +=
          2.2 *
          delta;

      } else {

        p2x -=
          2.2 *
          delta;

      }

    }


    /*
      Attack when close.
    */

    if (
      Math.abs(distance) <=
        attackRange &&
      aiTimer > 28
    ) {

      attackP2();

      aiTimer = 0;

    }


    updatePositions();

  }


  /* =====================================
     GAME LOOP
  ===================================== */

  function loop(
    time
  ) {

    if (!running)
      return;


    const delta =
      Math.min(
        (time - lastTime) /
          16.67,
        2
      );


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


    /* P1 */

    if (
      keys["a"]
    ) {

      moveP1(-1);

    }


    if (
      keys["d"]
    ) {

      moveP1(1);

    }


    /* P2 */

    if (
      mode === 2
    ) {

      if (
        keys["arrowleft"]
      ) {

        moveP2(-1);

      }


      if (
        keys["arrowright"]
      ) {

        moveP2(1);

      }

    }


    /* AI */

    updateAI(
      delta
    );


    if (
      p1AttackCooldown >
      0
    ) {

      p1AttackCooldown -=
        delta;

    }


    if (
      p2AttackCooldown >
      0
    ) {

      p2AttackCooldown -=
        delta;

    }


    updatePositions();


    animationId =
      requestAnimationFrame(
        loop
      );

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause() {

    lastTime =
      performance.now();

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


    window.removeEventListener(
      "keyup",
      keyup
    );

  }


  /* =====================================
     START
  ===================================== */

  updateHUD();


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