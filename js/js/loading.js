/* ========================================
   ELEMENT
======================================== */

const loading = document.querySelector("#loading");
const circle = document.querySelector("#loading .circle path");

const walker = document.querySelector(".walker");
const walkerArea = document.querySelector(".walker-area");
const walkerImage = walker?.querySelector(".walker_img");

const main = document.querySelector("#main");
const homeInner = document.querySelector(".home .home_inner");
const homeGuide = document.querySelector(".home_guide");

/* ========================================
   LOADING START
======================================== */

function start() {
    loading.classList.add("start");
    walker.classList.add("right");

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

    // CSS 이동이 실제로 끝난 순간에 메인 쫄라맨으로 전환
    const handleWalkComplete = (event) => {
        if (event.target !== walker || event.animationName !== "walk-left") return;
        walker.removeEventListener("animationend", handleWalkComplete);
        finish();
    };
    walker.addEventListener("animationend", handleWalkComplete);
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
    loading.style.display = "none";

    walker.classList.remove("left", "right");
    walker.classList.add("stop");

    // 걷는 포즈에서 메인페이지의 정지 포즈로 자연스럽게 맞춘 뒤 교대
    window.setTimeout(() => {
        if (walkerImage && homeInner) {
            homeGuide?.remove();
            walkerImage.classList.remove("walker_img");
            walkerImage.classList.add("home_guide", "is-arriving");
            homeInner.append(walkerImage);
        }

        walkerArea.hidden = true;
        document.body.classList.remove("is-loading");
        requestAnimationFrame(() => walkerImage?.classList.remove("is-arriving"));
    }, 200);

}

/* ========================================
   EXECUTE
======================================== */

if (loading && circle && walker && walkerArea && main) {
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
