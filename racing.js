/* =========================================
   NEON RACING
   PLAYABLE RACING GAME
========================================= */

export function createGame({
  container,
  mode,
  setScore,
  gameOver,
  getPaused
}) {

  /* =====================================
     GAME HTML
  ===================================== */

  container.innerHTML = `

    <div class="racing-game">

      <div class="race-hud">

        <div>
          <small>SPEED</small>
          <strong id="raceSpeed">0</strong>
          <span>KM/H</span>
        </div>

        <div>
          <small>DISTANCE</small>
          <strong id="raceDistance">0</strong>
          <span>M</span>
        </div>

        <div>
          <small>COINS</small>
          <strong id="raceCoins">0</strong>
        </div>

      </div>


      <div
        id="raceRoad"
        class="race-road"
      >

        <div class="race-lane lane-a"></div>
        <div class="race-lane lane-b"></div>


        <div
          id="racePlayer"
          class="race-car race-player"
        >

          <div class="race-window"></div>

          <div class="race-light left"></div>
          <div class="race-light right"></div>

        </div>


        <div
          id="raceObjects"
        ></div>

      </div>


      <div class="race-help">

        <span>
          ← A
        </span>

        MOVE

        <span>
          D →
        </span>

      </div>

    </div>

  `;


  /* =====================================
     ELEMENTS
  ===================================== */

  const road =
    container.querySelector(
      "#raceRoad"
    );

  const player =
    container.querySelector(
      "#racePlayer"
    );

  const objects =
    container.querySelector(
      "#raceObjects"
    );

  const speedText =
    container.querySelector(
      "#raceSpeed"
    );

  const distanceText =
    container.querySelector(
      "#raceDistance"
    );

  const coinsText =
    container.querySelector(
      "#raceCoins"
    );


  /* =====================================
     STYLE
  ===================================== */

  const style =
    document.createElement(
      "style"
    );

  style.textContent = `

    .racing-game {

      width: 100%;
      height: 100%;

      min-height: 570px;

      position: relative;

      display: flex;

      align-items: center;
      justify-content: center;

      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 20%,
          #111b2c,
          #050507 70%
        );

    }


    .race-hud {

      position: absolute;

      top: 18px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 20;

      display: flex;

      gap: 45px;

      padding: 10px 18px;

      background:
        rgba(5,5,8,.82);

      border:
        1px solid #292934;

      border-radius: 8px;

      backdrop-filter:
        blur(8px);

    }


    .race-hud div {

      min-width: 70px;

      text-align: center;

    }


    .race-hud small {

      display: block;

      color: #555;

      font-size: 7px;

      letter-spacing: 2px;

    }


    .race-hud strong {

      display: inline-block;

      margin-top: 3px;

      color: #00efff;

      font-size: 18px;

    }


    .race-hud span {

      color: #555;

      font-size: 7px;

    }


    .race-road {

      width:
        min(430px, 80vw);

      height: 100%;

      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:

        linear-gradient(
          90deg,
          #07070b,
          #15151b 12%,
          #1b1b22 50%,
          #15151b 88%,
          #07070b
        );

      border-left:
        2px solid #252530;

      border-right:
        2px solid #252530;

    }


    .race-road::before {

      content: "";

      position: absolute;

      inset: 0;

      background:

        repeating-linear-gradient(
          0deg,
          transparent 0,
          transparent 75px,
          rgba(0,239,255,.04) 75px,
          rgba(0,239,255,.04) 77px
        );

      animation:
        roadLines .35s linear infinite;

    }


    @keyframes roadLines {

      from {
        transform:
          translateY(0);
      }

      to {
        transform:
          translateY(77px);
      }

    }


    .race-lane {

      position: absolute;

      top: -100%;

      width: 4px;

      height: 300%;

      background:

        repeating-linear-gradient(
          to bottom,
          transparent 0,
          transparent 35px,
          rgba(255,255,255,.48) 35px,
          rgba(255,255,255,.48) 90px,
          transparent 90px,
          transparent 130px
        );

      animation:
        laneMove .4s linear infinite;

    }


    .lane-a {
      left: 33.333%;
    }


    .lane-b {
      left: 66.666%;
    }


    @keyframes laneMove {

      from {
        transform:
          translateY(0);
      }

      to {
        transform:
          translateY(130px);
      }

    }


    .race-car {

      width: 50px;
      height: 90px;

      position: absolute;

      border-radius:
        12px 12px 7px 7px;

    }


    .race-player {

      bottom: 45px;

      transform:
        translateX(-50%);

      z-index: 10;

      background:
        linear-gradient(
          90deg,
          #8d0047,
          #ff147d,
          #ff65a9
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.7),

        0 0 35px
        rgba(255,20,125,.3);

    }


    .race-window {

      position: absolute;

      left: 7px;
      right: 7px;

      top: 10px;

      height: 27px;

      background:
        linear-gradient(
          135deg,
          #081923,
          #2b5267
        );

      border-radius: 7px;

      border:
        1px solid #4e8498;

    }


    .race-window::after {

      content: "";

      position: absolute;

      left: 7px;
      right: 7px;

      bottom: -25px;

      height: 18px;

      background: #101015;

      border-radius: 5px;

    }


    .race-light {

      width: 10px;
      height: 5px;

      position: absolute;

      bottom: 7px;

      background: white;

      border-radius: 3px;

      box-shadow:
        0 0 8px white;

    }


    .race-light.left {
      left: 7px;
    }


    .race-light.right {
      right: 7px;
    }


    .race-enemy {

      width: 48px;
      height: 86px;

      position: absolute;

      border-radius:
        12px 12px 7px 7px;

      background:
        linear-gradient(
          90deg,
          #004e58,
          #00d5df,
          #007680
        );

      box-shadow:
        0 0 16px
        rgba(0,239,255,.5);

    }


    .race-enemy::before {

      content: "";

      position: absolute;

      left: 6px;
      right: 6px;

      top: 9px;

      height: 25px;

      border-radius: 6px;

      background:
        #10252c;

      border:
        1px solid #3b7f89;

    }


    .race-coin {

      width: 24px;
      height: 24px;

      position: absolute;

      border-radius: 50%;

      background:
        radial-gradient(
          circle,
          #fff9a0,
          #ffe600 45%,
          #a28d00
        );

      box-shadow:
        0 0 10px #ffe600,
        0 0 25px
        rgba(255,230,0,.4);

      animation:
        coinRotate .55s linear infinite;

    }


    @keyframes coinRotate {

      0% {
        transform:
          rotateY(0);
      }

      50% {
        transform:
          rotateY(90deg)
          scale(.7);
      }

      100% {
        transform:
          rotateY(180deg);
      }

    }


    .race-help {

      position: absolute;

      bottom: 15px;

      left: 50%;

      transform:
        translateX(-50%);

      color: #444;

      font-size: 8px;

      letter-spacing: 2px;

      z-index: 30;

      white-space: nowrap;

    }


    .race-help span {

      color: #888;

      margin: 0 5px;

    }


    @media(max-width:600px) {

      .race-hud {

        gap: 15px;

        padding: 8px 10px;

      }

      .race-hud div {

        min-width: 55px;

      }

      .race-hud strong {

        font-size: 14px;

      }

      .race-road {

        width: 86vw;

      }

    }

  `;

  container.appendChild(
    style
  );


  /* =====================================
     GAME STATE
  ===================================== */

  let running = true;

  let paused = false;

  let animationId = null;

  let lastTime =
    performance.now();

  let playerLane = 1;

  let speed = 5;

  let distance = 0;

  let coins = 0;

  let spawnTimer = 0;

  let coinTimer = 0;

  let objectsList = [];


  /* =====================================
     LANE POSITION
  ===================================== */

  function laneX(
    lane
  ) {

    const width =
      road.clientWidth;

    const laneWidth =
      width / 3;

    return (
      laneWidth * lane +
      laneWidth / 2
    );

  }


  function updatePlayer() {

    player.style.left =
      `${laneX(playerLane)}px`;

  }


  updatePlayer();


  /* =====================================
     MOVE PLAYER
  ===================================== */

  function moveLeft() {

    if (!running || paused)
      return;

    if (playerLane > 0) {

      playerLane--;

      updatePlayer();

    }

  }


  function moveRight() {

    if (!running || paused)
      return;

    if (playerLane < 2) {

      playerLane++;

      updatePlayer();

    }

  }


  /* =====================================
     KEYBOARD
  ===================================== */

  function keydown(
    event
  ) {

    if (
      event.key ===
        "ArrowLeft" ||
      event.key.toLowerCase() ===
        "a"
    ) {

      moveLeft();

    }


    if (
      event.key ===
        "ArrowRight" ||
      event.key.toLowerCase() ===
        "d"
    ) {

      moveRight();

    }

  }


  /* =====================================
     CREATE ENEMY
  ===================================== */

  function createEnemy() {

    const element =
      document.createElement(
        "div"
      );

    element.className =
      "race-enemy";


    const lane =
      Math.floor(
        Math.random() * 3
      );


    const x =
      laneX(lane);


    const y =
      -110;


    element.style.left =
      `${x - 24}px`;

    element.style.top =
      `${y}px`;


    objects.appendChild(
      element
    );


    objectsList.push({

      element,

      type: "enemy",

      lane,

      x,

      y

    });

  }


  /* =====================================
     CREATE COIN
  ===================================== */

  function createCoin() {

    const element =
      document.createElement(
        "div"
      );

    element.className =
      "race-coin";


    const lane =
      Math.floor(
        Math.random() * 3
      );


    const x =
      laneX(lane);


    const y =
      -40;


    element.style.left =
      `${x - 12}px`;

    element.style.top =
      `${y}px`;


    objects.appendChild(
      element
    );


    objectsList.push({

      element,

      type: "coin",

      lane,

      x,

      y

    });

  }


  /* =====================================
     COLLISION
  ===================================== */

  function collision(
    first,
    second
  ) {

    const a =
      first.getBoundingClientRect();

    const b =
      second.getBoundingClientRect();


    return !(
      a.right < b.left ||
      a.left > b.right ||
      a.bottom < b.top ||
      a.top > b.bottom
    );

  }


  /* =====================================
     END GAME
  ===================================== */

  function finish() {

    if (!running)
      return;

    running = false;

    if (
      animationId
    ) {

      cancelAnimationFrame(
        animationId
      );

    }


    gameOver(
      Math.floor(distance)
    );

  }


  /* =====================================
     UPDATE UI
  ===================================== */

  function updateUI() {

    speedText.textContent =
      Math.floor(
        speed * 22
      );

    distanceText.textContent =
      Math.floor(
        distance
      );

    coinsText.textContent =
      coins;


    setScore(
      Math.floor(distance),
      0
    );

  }


  /* =====================================
     GAME LOOP
  ===================================== */

  function loop(
    time
  ) {

    if (!running)
      return;


    if (getPaused()) {

      paused = true;

      lastTime = time;

      animationId =
        requestAnimationFrame(
          loop
        );

      return;

    }


    paused = false;


    const delta =
      Math.min(
        (time - lastTime) /
          16.67,
        2
      );


    lastTime =
      time;


    /* SPEED */

    speed +=
      0.0015 * delta;


    /* DISTANCE */

    distance +=
      speed * 0.035 * delta;


    /* SPAWN */

    spawnTimer +=
      delta;

    coinTimer +=
      delta;


    const enemyRate =
      Math.max(
        28,
        68 - speed * 3
      );


    if (
      spawnTimer >
      enemyRate
    ) {

      createEnemy();

      spawnTimer = 0;

    }


    if (
      coinTimer >
      45
    ) {

      createCoin();

      coinTimer = 0;

    }


    /* MOVE */

    for (
      let i =
        objectsList.length - 1;

      i >= 0;

      i--
    ) {

      const object =
        objectsList[i];


      object.y +=
        speed * delta;


      object.element.style.top =
        `${object.y}px`;


      /* COLLISION */

      if (
        collision(
          player,
          object.element
        )
      ) {


        if (
          object.type ===
          "coin"
        ) {

          coins++;

          distance +=
            10;

          object.element.remove();

          objectsList.splice(
            i,
            1
          );

          continue;

        }


        if (
          object.type ===
          "enemy"
        ) {

          finish();

          return;

        }

      }


      /* REMOVE */

      if (
        object.y >
        road.clientHeight +
          120
      ) {

        object.element.remove();

        objectsList.splice(
          i,
          1
        );

      }

    }


    updateUI();


    animationId =
      requestAnimationFrame(
        loop
      );

  }


  /* =====================================
     PAUSE
  ===================================== */

  function pause(
    value
  ) {

    paused =
      value;

    lastTime =
      performance.now();

  }


  /* =====================================
     MOBILE CONTROL
  ===================================== */

  function control(
    action
  ) {

    if (
      action ===
      "left"
    ) {

      moveLeft();

    }


    if (
      action ===
      "right"
    ) {

      moveRight();

    }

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


    objectsList.forEach(
      object => {

        object.element.remove();

      }
    );


    objectsList = [];

  }


  /* =====================================
     START
  ===================================== */

  updateUI();

  animationId =
    requestAnimationFrame(
      loop
    );


  /* =====================================
     RETURN GAME API
  ===================================== */

  return {

    keydown,

    control,

    pause,

    destroy

  };

}