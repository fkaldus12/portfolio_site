/* ========================================
   ELEMENT
======================================== */

const loading = document.querySelector("#loading");
const circle = document.querySelector("#loading .circle path");

const walker = document.querySelector(".walker");
const walkerArea = document.querySelector(".walker-area");

const main = document.querySelector("#main");

const arm1 = document.querySelector("#arm1");
const arm2 = document.querySelector("#arm2");

const leg1 = document.querySelector("#leg1");
const leg2 = document.querySelector("#leg2");

/* ========================================
   WALKING MOTION
======================================== */

const arms = [
    "M 50 46 Q 44 66 34 88",
    "M 50 46 Q 49 68 48 92",
    "M 50 46 Q 58 66 70 85",
    "M 50 46 Q 55 66 58 92",
];

const legs = [
    "M 49 88 Q 62 116 71 150 L 77 153",
    "M 49 88 Q 51 118 51 153 L 57 153",
    "M 49 88 Q 39 119 27 151 L 34 152",
    "M 49 88 Q 46 112 32 128 L 37 130",
];

let frame = 0;
let walk;

/* 팔과 다리 움직임 */

function move() {
    const opposite = (frame + 2) % 4;

    arm1.setAttribute("d", arms[opposite]);
    arm2.setAttribute("d", arms[frame]);

    leg1.setAttribute("d", legs[frame]);
    leg2.setAttribute("d", legs[opposite]);

    frame = (frame + 1) % 4;
}

/* ========================================
   LOADING START
======================================== */

function start() {
    loading.classList.add("start");
    walker.classList.add("right");

    move();

    // 팔다리 움직임 속도
    walk = setInterval(move, 120);
}

/* ========================================
   CIRCLE COMPLETE
======================================== */

function turnLeft() {
    // 쫄라맨 왼쪽으로 방향 전환
    walker.classList.remove("right");
    walker.classList.add("left");

    // 로딩 화면 제거 및 메인 페이지 등장
    showMain();

    // 왼쪽 최종 위치에 도착
    setTimeout(finish, 3800);
}

/* ========================================
   MAIN PAGE
======================================== */

function showMain() {
    loading.classList.add("hide");
    main.classList.add("show");
}

/* ========================================
   LOADING END
======================================== */

function finish() {
    clearInterval(walk);

    loading.style.display = "none";

    walker.classList.remove("left", "right");
    walker.classList.add("stop");

    walkerArea.classList.add("end");

    document.body.classList.remove("is-loading");

    // 쫄라맨이 멈췄을 때의 자세
    arm1.setAttribute("d", "M 50 46 Q 57 66 63 92");
    arm2.setAttribute("d", "M 50 46 Q 44 60 37 91");

    leg1.setAttribute("d", "M 49 88 Q 57 117 65 153 L 71 153");
    leg2.setAttribute("d", "M 49 88 Q 39 115 32 153 L 37 153");
}

/* ========================================
   EXECUTE
======================================== */

if (loading && circle && walker && walkerArea && main && arm1 && arm2 && leg1 && leg2) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
    } else {
        // 원형 선이 완성되면 왼쪽으로 이동
        circle.addEventListener("animationend", turnLeft, {
            once: true,
        });

        start();
    }
}
