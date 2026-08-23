/* =========================================
   NEON DODGE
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
    <div class="dodge-game">

      <div class="dodge-hud">

        <div>
          <small>PLAYER 1</small>
          <strong id="dodgeScore1">0</strong>
        </div>

        <div>
          <small>TIME</small>
          <strong id="dodgeTime">30</strong>
        </div>

        <div>
          <small>
            ${mode === 2 ? "PLAYER 2" : "LEVEL"}
          </small>
          <strong id="dodgeScore2">
            ${mode === 2 ? "0" : "1"}
          </strong>
        </div>

      </div>


      <div
        id="dodgeBoard"
        class="dodge-board"
      >

        <div class="dodge-grid"></div>

        <div
          id="dodgePlayer1"
          class="dodge-player dodge-one"
        >
          <span></span>
        </div>

        <div
          id="dodgePlayer2"
          class="dodge-player dodge-two"
        >
          <span></span>
        </div>

        <div
          id="dodgeObjects"
          class="dodge-objects"
        ></div>

      </div>


      <div
        id="dodgeMessage"
        class="dodge-message"
      >
        SURVIVE 30 SECONDS
      </div>


      <div class="dodge-help">

        P1:
        <span>W A S D</span>

        ${
          mode === 2
            ? `
              <b>•</b>
              P2:
              <span>ARROWS</span>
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

    .dodge-game {
      width: 100%;
      min-height: 570px;

      position: relative;

      overflow: hidden;

      background:
        radial-gradient(
          circle at center,
          #151526,
          #050608 75%
        );
    }


    .dodge-hud {
      position: absolute;

      top: 15px;
      left: 50%;

      transform:
        translateX(-50%);

      z-index: 50;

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


    .dodge-hud div {
      min-width: 70px;
    }


    .dodge-hud small {
      display: block;

      color: #55566a;

      font-size: 7px;

      letter-spacing: 2px;
    }


    .dodge-hud strong {
      display: block;

      margin-top: 4px;

      color: #ffe600;

      font-size: 17px;
    }


    .dodge-board {
      position: absolute;

      inset: 0;

      overflow: hidden;
    }


    .dodge-grid {
      position: absolute;

      inset: -100px;

      background:
        linear-gradient(
          rgba(255,20,125,.04)
          1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(0,239,255,.04)
          1px,
          transparent 1px
        );

      background-size:
        45px 45px;

      transform:
        perspective(400px)
        rotateX(30deg)
        scale(1.2);

      transform-origin:
        bottom center;
    }


    .dodge-player {
      width: 28px;
      height: 28px;

      position: absolute;

      z-index: 30;

      border-radius: 6px;

      transform:
        rotate(45deg);

      box-shadow:
        0 0 18px;
    }


    .dodge-one {
      background:
        #00efff;

      box-shadow:
        0 0 18px
        rgba(0,239,255,.7);
    }


    .dodge-two {
      display: none;

      background:
        #ff147d;

      box-shadow:
        0 0 18px
        rgba(255,20,125,.7);
    }


    .dodge-player span {
      width: 8px;
      height: 8px;

      position: absolute;

      left: 10px;
      top: 10px;

      border-radius: 50%;

      background:
        white;

      box-shadow:
        0 0 10px white;
    }


    .dodge-danger {
      position: absolute;

      z-index: 20;

      border-radius: 50%;

      background:
        #ff147d;

      box-shadow:
        0 0 12px
        rgba(255,20,125,.8);

      animation:
        dangerPulse .3s
        ease-in-out
        infinite
        alternate;
    }


    @keyframes dangerPulse {

      from {
        transform: scale(.8);
      }

      to {
        transform: scale(1.15);
      }

    }


    .dodge-wall {
      position: absolute;

      z-index: 19;

      background:
        linear-gradient(
          90deg,
          #ff147d,
          #ffe600,
          #ff147d
        );

      box-shadow:
        0 0 15px
        rgba(255,20,125,.5);
    }


    .dodge-power {
      width: 20px;
      height: 20px;

      position: absolute;

      z-index: 21;

      border-radius: 50%;

      background:
        #5cff9d;

      box-shadow:
        0 0 18px
        #5cff9d;

      animation:
        powerPulse .5s
        ease-in-out
        infinite
        alternate;
    }


    @keyframes powerPulse {

      from {
        transform: scale(.75);
      }

      to {
        transform: scale(1.25);
      }

    }


    .dodge-message {
      position: absolute;

      left: 50%;
      bottom: 65px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #596274;

      font-size: 9px;

      font-weight: 900;

      letter-spacing: 2px;

      white-space: nowrap;
    }


    .dodge-help {
      position: absolute;

      left: 50%;
      bottom: 15px;

      transform:
        translateX(-50%);

      z-index: 50;

      color: #414752;

      font-size: 8px;

      letter-spacing: 1.5px;

      white-space: nowrap;
    }


    .dodge-help span {
      color: #8a929f;
    }


    .dodge-help b {
      margin: 0 8px;

      color: #333;
    }


    @media(max-width:600px) {

      .dodge-hud {
        gap: 10px;

        padding:
          8px 10px;
      }


      .dodge-hud div {
        min-width: 55px;
      }


      .dodge-hud strong {
        font-size: 14px;
      }


      .dodge-message {
        bottom: 85px;
      }


      .dodge-help {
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
      "#dodgeBoard"
    );

  const player1 =
    container.querySelector(
      "#dodgePlayer1"
    );

  const player2 =
    container.querySelector(
      "#dodgePlayer2"
    );

  const objects =
    container.querySelector(
      "#dodgeObjects"
    );

  const score1Text =
    container.querySelector(
      "#dodgeScore1"
    );

  const score2Text =
    container.querySelector(
      "#dodgeScore2"
    );

  const timeText =
    container.querySelector(
      "#dodgeTime"
    );

  const message =
    container.querySelector(
      "#dodgeMessage"
    );


  /* =====================================
     STATE
  ===================================== */

  let running = true;

  let animationId = null;

  let lastTime =
    performance.now();

  let spawnTimer = 0;

  let powerTimer = 0;

  let timeLeft = 30;

  let score1 = 0;

  let score2 = 0;

  let keys = {};

  let objectsList = [];


  const p1 = {

    x:
      board.clientWidth * .35,

    y:
      board.clientHeight * .55,

    speed: 5,

    alive: true,

    shield: false

  };


  const p2 = {

    x:
      board.clientWidth * .65,

    y:
      board.clientHeight * .55,

    speed: 5,

    alive: true,

    shield: false

  };


  /* =====================================
     INIT
  ===================================== */

  if (
    mode === 2
  ) {

    player2.style.display =
      "block";

  }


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
     PLAYER MOVEMENT
  ===================================== */

  function updatePlayer(
    player,
    element,
    controls,
    delta
  ) {

    if (
      !player.alive
    ) {

      return;

    }


    if (
      keys[controls.up]
    ) {

      player.y -=
        player.speed *
        delta;

    }


    if (
      keys[controls.down]
    ) {

      player.y +=
        player.speed *
        delta;

    }


    if (
      keys[controls.left]
    ) {

      player.x -=
        player.speed *
        delta;

    }


    if (
      keys[controls.right]
    ) {

      player.x +=
        player.speed *
        delta;

    }


    player.x =
      Math.max(
        15,
        Math.min(
          board.clientWidth - 43,
          player.x
        )
      );


    player.y =
      Math.max(
        80,
        Math.min(
          board.clientHeight - 60,
          player.y
        )
      );


    element.style.left =
      `${player.x}px`;

    element.style.top =
      `${player.y}px`;

  }


  /* =====================================
     RANDOM DANGER
  ===================================== */

  function spawnDanger() {

    const type =
      Math.random();


    /*
      Circle
    */

    if (
      type < .55
    ) {

      const size =
        18 +
        Math.random() *
        22;


      const element =
        document.createElement(
          "div"
        );


      element.className =
        "dodge-danger";


      const x =
        30 +
        Math.random() *
        (
          board.clientWidth -
          70
        );


      const y =
        90 +
        Math.random() *
        (
          board.clientHeight -
          150
        );


      element.style.width =
        `${size}px`;

      element.style.height =
        `${size}px`;

      element.style.left =
        `${x}px`;

      element.style.top =
        `${y}px`;


      objects.appendChild(
        element
      );


      objectsList.push({

        element,

        type: "danger",

        x,

        y,

        width: size,

        height: size,

        vx:
          (
            Math.random() -
            .5
          ) * 2.5,

        vy:
          (
            Math.random() -
            .5
          ) * 2.5

      });

      return;

    }


    /*
      Moving wall
    */

    const horizontal =
      Math.random() > .5;


    const wall =
      document.createElement(
        "div"
      );


    wall.className =
      "dodge-wall";


    let width;
    let height;
    let x;
    let y;
    let vx;
    let vy;


    if (
      horizontal
    ) {

      width =
        100 +
        Math.random() * 80;

      height = 9;

      x =
        20 +
        Math.random() *
        (
          board.clientWidth -
          140
        );

      y =
        100 +
        Math.random() *
        (
          board.clientHeight -
          180
        );

      vx =
        Math.random() > .5
          ? 2.2
          : -2.2;

      vy = 0;

    } else {

      width = 9;

      height =
        100 +
        Math.random() * 80;

      x =
        20 +
        Math.random() *
        (
          board.clientWidth -
          50
        );

      y =
        100 +
        Math.random() *
        (
          board.clientHeight -
          190
        );

      vx = 0;

      vy =
        Math.random() > .5
          ? 2.2
          : -2.2;

    }


    wall.style.width =
      `${width}px`;

    wall.style.height =
      `${height}px`;

    wall.style.left =
      `${x}px`;

    wall.style.top =
      `${y}px`;


    objects.appendChild(
      wall
    );


    objectsList.push({

      element: wall,

      type: "wall",

      x,

      y,

      width,

      height,

      vx,

      vy

    });

  }


  /* =====================================
     POWER UP
  ===================================== */

  function spawnPower() {

    const power =
      document.createElement(
        "div"
      );


    power.className =
      "dodge-power";


    const x =
      30 +
      Math.random() *
      (
        board.clientWidth -
        60
      );


    const y =
      100 +
      Math.random() *
      (
        board.clientHeight -
        180
      );


    power.style.left =
      `${x}px`;

    power.style.top =
      `${y}px`;


    objects.appendChild(
      power
    );


    objectsList.push({

      element: power,

      type: "power",

      x,

      y,

      width: 20,

      height: 20,

      vx: 0,

      vy: 0

    });

  }


  /* =====================================
     OBJECT MOVEMENT
  ===================================== */

  function updateObjects(
    delta
  ) {

    for (
      const object of
      objectsList
    ) {

      object.x +=
        object.vx *
        delta;

      object.y +=
        object.vy *
        delta;


      if (
        object.type ===
        "danger"
      ) {

        if (
          object.x < 10 ||
          object.x >
            board.clientWidth -
            object.width -
            10
        ) {

          object.vx =
            -object.vx;

        }


        if (
          object.y < 75 ||
          object.y >
            board.clientHeight -
            object.height -
            20
        ) {

          object.vy =
            -object.vy;

        }

      }


      if (
        object.type ===
        "wall"
      ) {

        if (
          object.x < 10 ||
          object.x >
            board.clientWidth -
            object.width -
            10
        ) {

          object.vx =
            -object.vx;

        }


        if (
          object.y < 75 ||
          object.y >
            board.clientHeight -
            object.height -
            20
        ) {

          object.vy =
            -object.vy;

        }

      }


      object.element.style.left =
        `${object.x}px`;

      object.element.style.top =
        `${object.y}px`;

    }

  }


  /* =====================================
     COLLISION
  ===================================== */

  function intersects(
    player,
    object
  ) {

    return (

      player.x <
        object.x +
        object.width &&

      player.x + 28 >
        object.x &&

      player.y <
        object.y +
        object.height &&

      player.y + 28 >
        object.y

    );

  }


  /* =====================================
     HANDLE COLLISIONS
  ===================================== */

  function handlePlayer(
    player,
    playerElement,
    number
  ) {

    if (
      !player.alive
    ) {

      return;

    }


    for (
      let i =
        objectsList.length - 1;

      i >= 0;

      i--
    ) {

      const object =
        objectsList[i];


      if (
        !intersects(
          player,
          object
        )
      ) {

        continue;

      }


      if (
        object.type ===
        "power"
      ) {

        player.shield =
          true;


        playerElement.style.boxShadow =
          "0 0 25px #5cff9d";


        object.element.remove();


        objectsList.splice(
          i,
          1
        );


        setTimeout(
          () => {

            player.shield =
              false;


            playerElement.style.boxShadow =
              "";

          },
          5000
        );


        continue;

      }


      if (
        player.shield
      ) {

        player.shield =
          false;


        playerElement.style.boxShadow =
          "";


        object.element.remove();


        objectsList.splice(
          i,
          1
        );


        continue;

      }


      player.alive =
        false;


      playerElement.style.opacity =
        ".2";


      if (
        number === 1
      ) {

        score1 = 0;

      } else {

        score2 = 0;

      }


      updateScore();

    }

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
      "TIME UP";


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
      700
    );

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

      p1.x -= 35;

    }


    if (
      action ===
      "right"
    ) {

      p1.x += 35;

    }


    if (
      action ===
      "up"
    ) {

      p1.y -= 35;

    }


    if (
      action ===
      "down"
    ) {

      p1.y += 35;

    }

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


    timeLeft -=
      delta /
      60;


    if (
      timeLeft <= 0
    ) {

      timeLeft = 0;

      updateScore();

      finish();

      return;

    }


    spawnTimer +=
      delta;

    powerTimer +=
      delta;


    /*
      Difficulty increases
      as time passes.
    */

    const spawnRate =
      Math.max(
        18,
        65 -
        (
          30 -
          timeLeft
        ) * 1.2
      );


    if (
      spawnTimer >
      spawnRate
    ) {

      spawnDanger();

      spawnTimer = 0;

    }


    if (
      powerTimer >
      500
    ) {

      spawnPower();

      powerTimer = 0;

    }


    updatePlayer(
      p1,
      player1,
      {
        up: "w",
        down: "s",
        left: "a",
        right: "d"
      },
      delta
    );


    if (
      mode === 2
    ) {

      updatePlayer(
        p2,
        player2,
        {
          up: "arrowup",
          down: "arrowdown",
          left: "arrowleft",
          right: "arrowright"
        },
        delta
      );

    }


    updateObjects(
      delta
    );


    handlePlayer(
      p1,
      player1,
      1
    );


    if (
      mode === 2
    ) {

      handlePlayer(
        p2,
        player2,
        2
      );

    }


    /*
      1P ends if player dies.
      2P ends if both die.
    */

    if (
      mode === 1 &&
      !p1.alive
    ) {

      finish();

    }


    if (
      mode === 2 &&
      !p1.alive &&
      !p2.alive
    ) {

      finish();

    }


    /*
      Remove old objects.
    */

    objectsList =
      objectsList.filter(
        object => {

          if (
            object.x <
              -150 ||
            object.x >
              board.clientWidth +
              150 ||
            object.y <
              -150 ||
            object.y >
              board.clientHeight +
              150
          ) {

            object.element.remove();

            return false;

          }

          return true;

        }
      );


    /*
      Survive = score.
    */

    score1 +=
      0.03 *
      delta;


    if (
      mode === 2
    ) {

      score2 +=
        0.03 *
        delta;

    }


    updateScore();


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


    objectsList.forEach(
      object => {

        object.element.remove();

      }
    );

  }


  /* =====================================
     START
  ===================================== */

  updateScore();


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