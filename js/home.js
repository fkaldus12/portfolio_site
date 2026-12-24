/* ========================================
    HOME
======================================== */

/* ========================================
    LENIS
======================================== */

const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.075,
    wheelMultiplier: 0.8,
});

if (document.body.classList.contains("is-loading")) {
    lenis.stop();
    document.addEventListener(
        "home:ready",
        () => {
            lenis.start();
            lenis.scrollTo(0, { immediate: true, force: true });
        },
        { once: true },
    );
}

function initHome() {
    const home = document.querySelector("#home");

    if (!home || home.dataset.homeReady === "true") return;

    const sticky = home.querySelector(".home_sticky");
    const inner = home.querySelector(".home_inner");
    const intro = home.querySelector(".home_intro");
    const items = home.querySelectorAll(".home_item");
    const words = home.querySelectorAll(".home_word_pair");
    const sparks = home.querySelector(".home_sparks");

    home.dataset.homeReady = "true";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ========================================
        FIGMA 기준 화면 크기
    ======================================== */

    const BASE_WIDTH = 1920;
    const BASE_HEIGHT = 910;

    /* ========================================
        이미지 크기 및 장면별 위치

        size   : [가로, 세로]
        frames : [x좌표, y좌표, 회전각도]

        1번째 배열 : Design
        2번째 배열 : Sketch
        3번째 배열 : Build
    ======================================== */

    const collage = {
        // 공책
        notebook: {
            size: [222, 264],
            frames: [
                [400, 237, 0],
                [-240, -300, -38],
                [1640, -18, 0],
            ],
        },

        // 연필
        pencil: {
            size: [222, 264],
            visualScale: 0.84,
            frames: [
                [467, 240, -8],
                [880, -300, 65],
                [1710, -5, -8],
            ],
        },

        // 핸드폰
        phone: {
            size: [166, 222],
            frames: [
                [709, 286, 7],
                [1880, 866, 7],
                [2160, 725, 24],
            ],
        },

        // 와이어프레임 종이
        wireframe: {
            size: [340, 255],
            frames: [
                [1038, 241, 0],
                [25, 30, 0],
                [551, 0, 0],
            ],
        },

        // 메모지
        memo: {
            size: [145, 194],
            frames: [
                [1363, 335, 7],
                [48, 865, 7],
                [1365, 431, -90],
            ],
        },

        // 마우스
        mouse: {
            size: [85, 128],
            frames: [
                [1608, 333, -15],
                [-150, 580, -35],
                [-11, 301, -15],
            ],
        },

        // 하늘색 파일
        folder: {
            size: [154, 154],
            frames: [
                [269, 543, -5],
                [-175, 480, -22],
                [545, 436, -5],
            ],
        },

        // 왼쪽 펜
        pen: {
            size: [162, 243],
            frames: [
                [458, 499, 0],
                [850, -255, -48],
                [994, 12, 0],
            ],
        },

        // USB
        usb: {
            size: [183, 229],
            frames: [
                [611, 643, 46],
                [1270, 1100, 80],
                [1766, 895, 46],
            ],
        },

        // 전구
        bulb: {
            size: [141, 188],
            frames: [
                [380, 751, 0],
                [780, 1100, -22],
                [953, 915, 0],
            ],
        },

        // 컴퓨터
        computer: {
            size: [552, 414],
            frames: [
                [1018, 652, 0],
                [1910, 40, 0],
                [950, 398, 0],
            ],
        },

        // Ctrl + S
        ctrl: {
            size: [106, 79],
            frames: [
                [1333, 594, 8],
                [2120, 320, 25],
                [1920, 186, 38],
            ],
        },

        // 앞쪽 영화 필름
        film: {
            size: [251.24, 188.43],
            frames: [
                [1542, 650, -103],
                [600, 500, -55],
                [160, 900, -65],
            ],
        },

        // 뒤쪽 영화 필름
        film2: {
            size: [251.24, 188.43],
            visualScale: 0.95,
            frames: [
                [1567, 691, -73],
                [1345, 650, -20],
                [173, 930, -25],
            ],
        },

        // 가위
        scissors: {
            size: [97.59, 246.94],
            frames: [
                [1514, 592, -163],
                [1150, 820, -100],
                [153, 824, -145],
            ],
        },
    };

    /* ========================================
        중앙 문구 위치
    ======================================== */

    const introFrames = [
        [975, 435],
        [926, 443],
        [936, 612],
    ];

    const wordNames = ["design", "sketch", "build"];

    /* ========================================
        변수 설정
    ======================================== */

    let width = 0;
    let height = 0;
    let scale = 1;

    let current = 0;
    let target = 0;

    let frameId = 0;
    let lastTime = 0;
    let activeWord = -1;

    /* ========================================
        애니메이션 계산 함수
    ======================================== */

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function lerp(start, end, progress) {
        return start + (end - start) * progress;
    }

    function ease(progress) {
        return progress * progress * (3 - 2 * progress);
    }

    /* ========================================
        화면 크기에 따른 이미지 크기 설정
    ======================================== */

    function measure() {
        width = inner.clientWidth;
        height = inner.clientHeight;

        if (!width || !height) return;

        scale = Math.min(width / BASE_WIDTH, height / BASE_HEIGHT);

        if (width <= 600) {
            scale = Math.max(scale, width / 1300);
        }

        items.forEach((item) => {
            const data = collage[item.dataset.item];

            if (!data) return;

            const [w, h] = data.size;

            item.style.setProperty("--item-width", `${w * scale}px`);

            item.style.setProperty("--item-height", `${h * scale}px`);
        });
    }

    /* ========================================
        현재 장면에 맞는 손글씨 표시
    ======================================== */

    function changeWord(index) {
        if (activeWord === index) return;

        activeWord = index;

        words.forEach((word) => {
            word.classList.toggle("is_active", word.dataset.word === wordNames[index]);
        });

        intro.setAttribute(
            "aria-label",
            `Hi, my name is Miyeon and I ${wordNames[index]} a website!`,
        );
    }

    /* ========================================
        이미지 이동 및 회전
    ======================================== */

    function render() {
        if (!width || !height) return;

        const progress = reduceMotion.matches ? Math.round(current) : current;
        sticky.classList.toggle("is-scrolled", progress >= 0.12);

        // 첫 번째 장면 → 두 번째 장면
        // 두 번째 장면 → 세 번째 장면

        const scene = progress < 1 ? 0 : 1;

        const localProgress = progress - scene;

        const moveProgress = ease(clamp((localProgress - 0.12) / 0.76, 0, 1));

        /* 콜라주 이미지 이동 */

        items.forEach((item) => {
            const data = collage[item.dataset.item];

            if (!data) return;

            const start = data.frames[scene];
            const end = data.frames[scene + 1];

            const x = lerp(start[0], end[0], moveProgress);

            const y = lerp(start[1], end[1], moveProgress);

            const rotation = lerp(start[2], end[2], moveProgress);

            const itemWidth = data.size[0] * scale;
            const itemHeight = data.size[1] * scale;

            const positionX = (x / BASE_WIDTH) * width - itemWidth / 2;

            const positionY = (y / BASE_HEIGHT) * height - itemHeight / 2;

            item.style.transform = `
                translate3d(
                    ${positionX}px,
                    ${positionY}px,
                    0
                )
                rotate(${rotation}deg)
                scale(${data.visualScale ?? 1})
            `;
        });

        /* 중앙 문구 이동 */

        const textStart = introFrames[scene];
        const textEnd = introFrames[scene + 1];

        const textX = lerp(textStart[0], textEnd[0], moveProgress);

        const textY = lerp(textStart[1], textEnd[1], moveProgress);

        intro.style.transform = `
            translate3d(
                ${(textX / BASE_WIDTH) * width}px,
                ${(textY / BASE_HEIGHT) * height}px,
                0
            )
            translate(-50%, -50%)
        `;

        /* 스크롤 진행률에 따라 글자 변경 */

        if (progress < 0.5) {
            changeWord(0);
        } else if (progress < 1.5) {
            changeWord(1);
        } else {
            changeWord(2);
        }
    }

    /* ========================================
        스크롤 진행률 계산
    ======================================== */

    function getScrollProgress() {
        const rect = home.getBoundingClientRect();

        const scrollDistance = rect.height - sticky.offsetHeight;

        if (scrollDistance <= 0) return 0;

        return clamp((-rect.top / scrollDistance) * 2, 0, 2);
    }

    /* ========================================
        부드러운 스크롤 애니메이션
    ======================================== */

    function animate(time) {
        frameId = 0;

        const deltaTime = lastTime ? Math.min(time - lastTime, 50) : 16.7;

        lastTime = time;

        current = reduceMotion.matches
            ? target
            : lerp(current, target, 1 - Math.exp(-deltaTime / 60));

        if (Math.abs(target - current) < 0.001) {
            current = target;
        }

        render();

        if (current !== target) {
            frameId = requestAnimationFrame(animate);
        } else {
            lastTime = 0;
        }
    }

    function handleScroll() {
        target = getScrollProgress();

        if (!frameId) {
            frameId = requestAnimationFrame(animate);
        }
    }

    /* ========================================
        화면 크기 변경
    ======================================== */

    function handleResize() {
        measure();

        target = getScrollProgress();
        current = target;

        render();
    }

    /* ========================================
        마우스 클릭 효과
    ======================================== */

    function createSpark(event) {
        const rect = inner.getBoundingClientRect();

        const spark = document.createElement("span");

        spark.classList.add("home_spark");

        spark.style.left = `${event.clientX - rect.left}px`;

        spark.style.top = `${event.clientY - rect.top}px`;

        const angles = [8, 57, 106, 154, 201, 249, 302];

        const lengths = [13, 10, 14, 9, 13, 11, 10];

        const radius = [9, 8, 7, 10, 8, 10, 8];

        const tilts = [2, -5, 4, -2, 6, -3, 1];

        angles.forEach((angle, index) => {
            const line = document.createElement("i");

            line.style.setProperty("--angle", `${angle}deg`);

            line.style.setProperty("--ray-length", `${lengths[index]}px`);

            line.style.setProperty("--ray-radius", `${radius[index]}px`);

            line.style.setProperty("--tilt", `${tilts[index]}deg`);

            spark.appendChild(line);
        });

        sparks.appendChild(spark);

        spark.addEventListener("animationend", () => spark.remove(), { once: true });

        setTimeout(() => spark.remove(), 650);
    }

    /* 이미지 클릭 시에만 효과 나타나기 */

    const shakes = new WeakMap();

    inner.addEventListener("click", (event) => {
        const item = event.target.closest(".home_item");
        if (!item) return;
        createSpark(event);
        if (reduceMotion.matches) return;

        // 스크롤 위치와 회전에 짧은 떨림만 더한다.
        shakes.get(item)?.cancel();
        const shake = item.animate(
            [0, -1.5, 1.5, -1.2, 1, -0.7, 0.45, -0.2, 0].map((angle) => ({
                transform: `translateX(${angle * 2}px) rotate(${angle}deg)`,
            })),
            { duration: 300, composite: "add", easing: "linear" },
        );
        shakes.set(item, shake);
        shake.onfinish = () => {
            if (shakes.get(item) === shake) shakes.delete(item);
        };
    });

    /* 이미지 드래그 방지 */

    inner.addEventListener("dragstart", (event) => {
        if (event.target.closest(".home_item")) {
            event.preventDefault();
        }
    });

    /* ========================================
        이벤트 실행
    ======================================== */

    window.addEventListener("scroll", handleScroll, { passive: true });

    window.addEventListener("resize", handleResize);

    reduceMotion.addEventListener?.("change", handleResize);

    if (typeof ResizeObserver !== "undefined") {
        const observer = new ResizeObserver(handleResize);

        observer.observe(inner);
    }

    /* 로딩 종료 후 다시 화면 계산 가능 */

    home.refreshHome = handleResize;

    /* 초기 실행 */

    handleResize();
}

/* ========================================
    DOM LOAD
======================================== */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome);
} else {
    initHome();
}
