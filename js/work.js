/* ========================================
   WORK
======================================== */

/* ========================================
   01. ELEMENTS
======================================== */

const workPage = document.querySelector(".work");

const workCard = document.querySelector(".work_card");
const workBox = document.querySelector(".work_box");

const workSlides = document.querySelector(".work_slides");
const workShape = document.querySelector("#work_shape");
const workLine = document.querySelector(".work_line");

const workDots = document.querySelectorAll(".work_dot");

const workIntro = document.querySelector(".work_intro");
const workDetail = document.querySelector(".work_detail");

const workDetailLine = document.querySelector(".work_detail_line");
const workDetailProgress = document.querySelector(".work_detail_progress");
const workDetailCurrent = document.querySelector(".work_detail_current");
const workDetailTotal = document.querySelector(".work_detail_total");

const workDetailTabs = document.querySelectorAll(".work_detail_tab");
const workDetailClose = document.querySelector(".work_detail_close");

const workDetailScrollers = document.querySelectorAll(".work_detail_scroller");

const workGuide = document.querySelector(".work_guide");

const siteHeader = document.querySelector(".header");

/* ========================================
   02. BASIC SETTINGS
======================================== */

const workHeight = 513;

const workTotal = workDots.length;

const workLength = workHeight * workTotal;

// 메인 썸네일 스크롤 감도
const workSpeed = 2;

// 메인 썸네일 이동 부드러움
const workSmooth = 0.12;

// 아래 스크롤 테두리 변형
const workGrow = 0.18;

// 위 스크롤 테두리 변형
const workShrink = 0.2;

// 화면 전환 시간
const workTransition = 600;

// 현재 썸네일
let workIndex = 0;

// 실제 이미지 위치
let workPosition = 0;

// 목표 이미지 위치
let workTarget = 0;

// 테두리 변형 정도
let workBend = 0;

// 스크롤 방향
let workDirection = 1;

// 애니메이션 ID
let workFrameId = null;

// 휠 타이머
let workWheelTimer = null;

// 화면 전환 타이머
let slideAnimation = null;
const workTrack = workPage.querySelector(".work_inner");
workTrack.className = "work_track";
const workPanels = [workCard, workIntro, workDetail].map((content) => {
    const panel = document.createElement("div");
    panel.className = "work_panel";
    const inner = document.createElement("div");
    inner.className = "work_inner";
    inner.append(content);
    panel.append(inner);
    workTrack.append(panel);
    return panel;
});
let lastWorkWheel = -Infinity;

// 휠 누적값
let workWheel = 0;

// 스크롤 시작 위치
let workStart = 0;

// 현재 화면
let workView = "list";

// 현재 카테고리
let workCategory = "instagram";

/* ========================================
   03. INFINITE THUMBNAIL
======================================== */

// 첫 번째 이미지 복제

const workFirst = workSlides.querySelector("image").cloneNode(true);

// 마지막 이미지 다음에 첫 번째 이미지 추가

workFirst.setAttribute("y", workLength);

workSlides.appendChild(workFirst);

/* ========================================
   04. HAND DRAWN SHAPE
======================================== */

// 기본 테두리

const workNormal = workShape.getAttribute("d");

// 아래 스크롤 - 볼록한 모양

const workDown = `
    M42 6
    C135 0 220 4 293 4
    C390 1 480 8 568 5
    C650 0 742 4 785 9
    C812 11 824 26 823 60

    C830 128 846 193 843 258
    C846 322 830 390 822 451

    C820 487 815 503 783 506
    C691 516 624 505 543 509
    C451 512 376 505 294 509
    C215 511 126 505 43 506
    C14 505 5 494 5 461

    C-5 395 -18 327 -15 256
    C-18 185 -5 127 5 61

    C6 30 12 9 42 6 Z
`;

// 위 스크롤 - 모래시계 모양

const workUp = `
    M42 6
    C135 0 220 4 293 4
    C390 1 480 8 568 5
    C650 0 742 4 785 9
    C812 11 824 26 823 60

    C818 128 773 193 773 258
    C773 322 818 390 822 451

    C820 487 815 503 783 506
    C691 516 624 505 543 509
    C451 512 376 505 294 509
    C215 511 126 505 43 506
    C14 505 5 494 5 461

    C9 395 54 327 54 256
    C54 185 9 127 5 61

    C6 30 12 9 42 6 Z
`;

/* ========================================
   06. DRAW WORK SHAPE
======================================== */

function drawWorkShape(bend) {
    const targetShape = bend >= 0 ? workDown : workUp;

    const amount = Math.min(Math.abs(bend), 1);

    const numbers = /-?\d+(?:\.\d+)?/g;

    const targetNumbers = targetShape.match(numbers).map(Number);

    let index = 0;

    const shape = workNormal.replace(numbers, (number) => {
        const start = Number(number);

        const end = targetNumbers[index++];

        return start + (end - start) * amount;
    });

    // 이미지 클리핑 영역
    workShape.setAttribute("d", shape);

    // 테두리
    workLine.setAttribute("d", shape);
}

/* ========================================
   07. THUMBNAIL INDICATOR
======================================== */

function updateWorkDots() {
    workDots.forEach((dot, index) => {
        const active = index === workIndex;

        dot.classList.toggle("active", active);

        dot.setAttribute("aria-current", active);
    });
}

/* ========================================
   08. THUMBNAIL POSITION
======================================== */

function showWork() {
    const position = ((workPosition % workLength) + workLength) % workLength;

    // 이미지 세로 이동
    workSlides.style.transform = `translateY(${-position}px)`;

    // 현재 이미지 번호
    const index = Math.round(position / workHeight) % workTotal;

    if (index !== workIndex) {
        workIndex = index;

        updateWorkDots();
    }
}

/* ========================================
   09. THUMBNAIL SCROLL ANIMATION
======================================== */

function animateWork() {
    const distance = workTarget - workPosition;

    const move = distance * workSmooth;

    // 이미지 이동
    workPosition += move;

    showWork();

    // 스크롤 방향에 따른 테두리 변형
    const power = Math.min(Math.abs(move) / 28, 1);

    const nextBend = power * workDirection;

    workBend += (nextBend - workBend) * 0.18;

    // 테두리 모양 변경
    drawWorkShape(workBend);

    // 박스 크기 변화
    let scale = 1;

    if (workBend > 0) {
        scale = 1 + workBend * workGrow;
    } else {
        scale = 1 + workBend * workShrink;
    }

    workCard.style.setProperty("--work-scale", scale);

    // 움직임 종료
    if (Math.abs(distance) < 0.2 && Math.abs(workBend) < 0.002) {
        workPosition = workTarget;

        workBend = 0;

        showWork();

        drawWorkShape(0);

        workCard.style.setProperty("--work-scale", 1);

        workFrameId = null;

        return;
    }

    workFrameId = requestAnimationFrame(animateWork);
}

/* ========================================
   10. START THUMBNAIL ANIMATION
======================================== */

function startWork() {
    if (workFrameId !== null) return;

    workFrameId = requestAnimationFrame(animateWork);
}

/* ========================================
   11. THUMBNAIL SNAP
======================================== */

function snapWork() {
    let nextIndex = Math.round(workTarget / workHeight);

    // 조금만 스크롤해도 다음 이미지로 이동
    if (nextIndex === workStart && Math.abs(workWheel) > 25) {
        nextIndex = workStart + Math.sign(workWheel);
    }

    workTarget = Math.max(0, Math.min(workTotal - 1, nextIndex)) * workHeight;

    workWheel = 0;

    workWheelTimer = null;

    startWork();
}

/* ========================================
   12. RESET THUMBNAIL
======================================== */

function resetWork() {
    cancelAnimationFrame(workFrameId);

    clearTimeout(workWheelTimer);

    workFrameId = null;

    workWheelTimer = null;

    lastWorkWheel = -Infinity;

    workIndex = 0;

    workPosition = 0;

    workTarget = 0;

    workBend = 0;

    workDirection = 1;

    workWheel = 0;

    workStart = 0;

    // 이미지 위치 초기화
    showWork();

    // 테두리 초기화
    drawWorkShape(0);

    // 박스 크기 초기화
    workCard.style.setProperty("--work-scale", 1);

    updateWorkDots();

    // 쫄라맨 표시 초기화
    if (workGuide) {
        workGuide.classList.remove("is-hidden");
    }
}

/* ========================================
   13. OPEN WORK INTRO
======================================== */

// 썸네일 클릭 - 프로젝트 소개 화면

function stopWorkSlides() {
    // 썸네일 스크롤 정지
    cancelAnimationFrame(workFrameId);

    clearTimeout(workWheelTimer);

    workFrameId = null;

    workWheelTimer = null;

    workWheel = 0;

    // 현재 이미지 위치 정렬
    workPosition = Math.round(workPosition / workHeight) * workHeight;

    workTarget = workPosition;

    workBend = 0;

    showWork();

    drawWorkShape(0);

    workCard.style.setProperty("--work-scale", 1);
}

function slideWork(nextView, onFinish) {
    const index = { list: 0, intro: 1, detail: 2 };
    const start = index[workView];
    const end = index[nextView];
    const duration = workView === "list" && nextView === "intro" ? 480 : workTransition;
    workView = "changing";
    const position = (i) => "translate3d(" + -100 * i + "%, 0, 0)";
    workPanels.forEach((panel) => {
        panel.inert = true;
    });
    workTrack.style.transform = position(end);
    const animation = workTrack.animate(
        [{ transform: position(start) }, { transform: position(end) }],
        {
            duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration,
            easing: "cubic-bezier(.42,0,.22,1)",
        },
    );
    slideAnimation = animation;
    animation.onfinish = () => {
        if (slideAnimation !== animation) return;
        slideAnimation = null;
        workPanels[end].inert = false;
        workView = nextView;
        if (nextView === "detail") {
            const scroller = document.querySelector('[data-work-scroller="' + workCategory + '"]');
            updateWorkDetailProgress(scroller);
            updateWorkGuide(scroller);
        }
        onFinish?.();
    };
}
function shakeWorkIntroTabs() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    workIntro.querySelectorAll(".work_detail_tab").forEach((tab, index) => {
        window.setTimeout(() => {
            tab.animate(
                [0, -1.5, 1.5, -1.2, 1, -0.7, 0.45, -0.2, 0].map((angle) => ({
                    transform: `translateX(${angle * 2}px) rotate(${angle}deg)`,
                })),
                { duration: 300, composite: "add", easing: "linear" },
            );
        }, index * 80);
    });
}

function openWorkIntro() {
    if (workView !== "list") return;
    stopWorkSlides();
    slideWork("intro", shakeWorkIntroTabs);
}

function backWorkList() {
    if (workView !== "intro") return;
    slideWork("list");
}

function openWorkDetail(category = "instagram") {
    if (workView !== "intro") return;
    slideWork("detail");
    setWorkCategory(category);
    siteHeader?.classList.add("is-work-detail");
}
/* ========================================
   16. HANDWRITTEN NUMBER
======================================== */

function renderWorkHandNumber(element, value) {
    if (!element) return;

    const rotations = [-8, 5, -4, 7, -6, 3, -9];

    const heights = [1, -1, 2, -2, 1, -2, 2];

    element.replaceChildren();

    String(value)
        .split("")
        .forEach((digit, index) => {
            const span = document.createElement("span");

            span.className = "work_hand_digit";

            span.textContent = digit;

            span.style.setProperty("--digit-rotate", `${rotations[index % rotations.length]}deg`);

            span.style.setProperty("--digit-y", `${heights[index % heights.length]}px`);

            element.appendChild(span);
        });
}

/* ========================================
   17. DETAIL PAGE NUMBER + MOVING LINE
======================================== */

function updateWorkDetailProgress(scroller) {
    if (!scroller || scroller.hidden) return;

    const items = [...scroller.querySelectorAll(".work_detail_item")];

    const total = items.length;

    if (!total) return;

    /* ----------------------------------------
       01. SCROLL PROGRESS
    ---------------------------------------- */

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);

    const currentScroll = scroller.scrollLeft;

    const progress = maxScroll > 0 ? Math.min(Math.max(currentScroll / maxScroll, 0), 1) : 0;

    /* ----------------------------------------
       02. VERTICAL LINE MOVEMENT
    ---------------------------------------- */

    const lineTravel = Math.min(800, Math.max(0, workDetail.clientWidth - 900));

    const lineMove = progress * lineTravel;

    // 세로선 이동
    if (workDetailLine) {
        workDetailLine.style.transform = `translate3d(${lineMove}px, 0, 0)`;
    }

    // 페이지 숫자도 같은 거리만큼 이동
    if (workDetailProgress) {
        workDetailProgress.style.transform = `translate3d(${lineMove}px, 0, 0)`;
    }

    /* ----------------------------------------
       03. CURRENT PAGE NUMBER
    ---------------------------------------- */

    // 실제 세로선 중앙 위치
    const lineRect = workDetailLine.getBoundingClientRect();

    const lineX = lineRect.left + lineRect.width / 2;

    let currentIndex = 0;

    items.forEach((item, index) => {
        const itemLeft = item.getBoundingClientRect().left;

        // 이미지 시작점이 세로선을 지나면 번호 변경
        if (itemLeft <= lineX) {
            currentIndex = index;
        }
    });

    /* ----------------------------------------
       04. NUMBER OUTPUT
    ---------------------------------------- */

    renderWorkHandNumber(workDetailCurrent, currentIndex + 1);

    renderWorkHandNumber(workDetailTotal, total);
}

/* ========================================
   18. STICKMAN VISIBILITY
======================================== */

// 첫 번째 콘텐츠에서만 쫄라맨 표시

function updateWorkGuide(scroller) {
    if (!workGuide || !scroller) return;

    // 첫 번째 이미지 위치인지 확인
    const isFirstPage = scroller.scrollLeft <= 5;

    // 첫 번째 콘텐츠일 때만 표시
    workGuide.classList.toggle("is-hidden", !isFirstPage);
}

/* ========================================
   19. CATEGORY CHANGE
======================================== */

function setWorkCategory(category) {
    workCategory = category;

    // 선택된 버튼 변경
    workDetailTabs.forEach((tab) => {
        if (tab.closest(".work_detail")) {
            tab.classList.toggle("active", tab.dataset.workCategory === category);
        }
    });

    // 카테고리 화면 전환
    workDetailScrollers.forEach((scroller) => {
        const active = scroller.dataset.workScroller === category;

        scroller.hidden = !active;

        if (active) {
            scroller.scrollLeft = 0;
        }
    });

    // 화면 표시 후 세로선 / 숫자 / 쫄라맨 갱신
    requestAnimationFrame(() => {
        const activeScroller = document.querySelector(`[data-work-scroller="${category}"]`);

        updateWorkDetailProgress(activeScroller);

        updateWorkGuide(activeScroller);
    });
}

function scrollWorkDetailBy(scroller, delta) {
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const nextScroll = scroller.scrollLeft + delta * 1.3;

    scroller.scrollLeft = Math.max(0, Math.min(nextScroll, maxScroll));
    updateWorkDetailProgress(scroller);
    updateWorkGuide(scroller);
}

/* ========================================
   20. CATEGORY BUTTON
======================================== */

workDetailTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        if (workView === "intro") {
            openWorkDetail(tab.dataset.workCategory);
            return;
        }

        setWorkCategory(tab.dataset.workCategory);
    });
});

/* ========================================
   21. HORIZONTAL SCROLL PROGRESS
======================================== */

workDetailScrollers.forEach((scroller) => {
    scroller.addEventListener("scroll", () => {
        if (workView !== "detail" || scroller.hidden) return;

        // 세로선과 페이지 숫자 업데이트
        updateWorkDetailProgress(scroller);

        // 쫄라맨 표시 여부 업데이트
        updateWorkGuide(scroller);
    });
});

/* ========================================
   22. HORIZONTAL WHEEL
======================================== */

// 마우스 휠 / 트랙패드 가로 이동

workDetailScrollers.forEach((scroller) => {
    scroller.addEventListener(
        "wheel",
        (e) => {
            if (workView !== "detail" || scroller.hidden) return;

            // 가로 트랙패드와 일반 세로 휠을 모두 가로 이동으로 사용
            let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

            // 휠 단위 보정
            if (e.deltaMode === 1) {
                delta *= 16;
            } else if (e.deltaMode === 2) {
                delta *= scroller.clientWidth;
            }

            if (Math.abs(delta) < 1) return;

            // 상세페이지 첫 위치에서 위로 스크롤하면 소개 화면으로 복귀
            if (delta < 0 && scroller.scrollLeft <= 2) {
                e.preventDefault();
                e.stopPropagation();

                backWorkIntro();

                return;
            }

            // 상세페이지에서는 브라우저 세로 스크롤 대신 가로 스크롤만 허용
            e.preventDefault();
            e.stopPropagation();

            scrollWorkDetailBy(scroller, delta);
        },
        { passive: false },
    );
});

/* ========================================
   23. BACK TO INTRO
======================================== */

// 상세페이지에서 위로 스크롤 - 소개 화면

function backWorkIntro() {
    if (workView !== "detail") return;
    workGuide?.classList.remove("is-hidden");
    siteHeader?.classList.remove("is-work-detail");
    slideWork("intro");
}

/* ========================================
   24. DETAIL CLOSE BUTTON
======================================== */

if (workDetailClose) {
    workDetailClose.addEventListener("click", openWork);
}

/* ========================================
   25. THUMBNAIL CLICK
======================================== */

workBox.addEventListener("click", openWorkIntro);
workIntro.querySelector(".work_intro_link").addEventListener("click", openWorkDetail);

/* ========================================
   26. MAIN MOUSE WHEEL
======================================== */

workPage.addEventListener(
    "wheel",
    (e) => {
        if (workPage.hidden || e.ctrlKey) return;
        const deltaAxis = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const newGesture = e.timeStamp - lastWorkWheel > 110;
        lastWorkWheel = e.timeStamp;

        /* ----------------------------------------
           DETAIL : 가로 스크롤
        ---------------------------------------- */

        if (workView === "detail") {
            const activeScroller = document.querySelector(`[data-work-scroller="${workCategory}"]`);

            if (!activeScroller || activeScroller.hidden) return;

            let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

            // 휠 단위 보정
            if (e.deltaMode === 1) {
                delta *= 16;
            } else if (e.deltaMode === 2) {
                delta *= activeScroller.clientWidth;
            }

            if (Math.abs(delta) < 0.5) return;

            e.preventDefault();
            e.stopPropagation();

            // 첫 번째 콘텐츠에서 위로 스크롤하면 소개 화면으로 복귀
            if (delta < 0 && activeScroller.scrollLeft <= 2) {
                backWorkIntro();
                return;
            }

            // 가로 스크롤 가능 범위
            scrollWorkDetailBy(activeScroller, delta);

            return;
        }

        /* ----------------------------------------
           화면 전환 중
        ---------------------------------------- */

        if (workView === "changing") {
            e.preventDefault();
            e.stopPropagation();
            return;
        }

        /* ----------------------------------------
           INTRO
        ---------------------------------------- */

        if (workView === "intro") {
            e.preventDefault();
            e.stopPropagation();

            if (!newGesture) return;
            if (deltaAxis > 0) {
                openWorkDetail();
            } else if (deltaAxis < 0) {
                backWorkList();
            }

            return;
        }

        /* ----------------------------------------
           MAIN THUMBNAIL
        ---------------------------------------- */

        if (workView !== "list") return;

        e.preventDefault();
        e.stopPropagation();

        let delta = deltaAxis;

        if (e.deltaMode === 1) {
            delta *= 16;
        } else if (e.deltaMode === 2) {
            delta *= workHeight;
        }

        if (Math.abs(delta) < 0.1) return;
        if (delta > 0 && workTarget >= workLength - workHeight) {
            if (newGesture && workIndex === workTotal - 1 && workTarget - workPosition < 12) {
                openWorkIntro();
            }
            return;
        }

        if (workWheelTimer === null) {
            workStart = Math.round(workTarget / workHeight);
        }

        workDirection = delta > 0 ? 1 : -1;

        workWheel += delta;
        workTarget = Math.max(0, Math.min(workLength - workHeight, workTarget + delta * workSpeed));

        startWork();

        clearTimeout(workWheelTimer);

        workWheelTimer = setTimeout(snapWork, 150);
    },
    {
        passive: false,
        capture: true,
    },
);

/* ========================================
   27. THUMBNAIL INDICATOR CLICK
======================================== */

workDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        if (workView !== "list") return;

        clearTimeout(workWheelTimer);

        workWheelTimer = null;

        workWheel = 0;

        const nextPosition = index * workHeight;

        workDirection = nextPosition > workPosition ? 1 : -1;

        workTarget = nextPosition;

        startWork();
    });
});

/* ========================================
   28. OPEN WORK
======================================== */

function openWork() {
    resetWork();

    showWorkList();

    workPage.hidden = false;

    workPage.classList.add("is-open");
}

/* ========================================
   29. CLOSE WORK
======================================== */

function closeWork() {
    workPage.hidden = true;

    workPage.classList.remove("is-open");

    // 헤더 복원
    if (siteHeader) {
        siteHeader.classList.remove("is-work-detail");
    }

    resetWork();

    showWorkList();
}

/* ========================================
   30. SHOW WORK LIST
======================================== */

function showWorkList() {
    slideAnimation?.cancel();
    slideAnimation = null;
    workTrack.style.transform = "translate3d(0, 0, 0)";
    workPanels.forEach((panel, index) => {
        panel.inert = index !== 0;
    });
    workCard.hidden = workIntro.hidden = workDetail.hidden = false;

    // 헤더 복원
    if (siteHeader) {
        siteHeader.classList.remove("is-work-detail");
    }

    // 쫄라맨 표시
    if (workGuide) {
        workGuide.classList.remove("is-hidden");
    }

    workView = "list";
}

/* ========================================
   31. INITIALIZE
======================================== */

// 최초 실행

resetWork();

showWorkList();

setWorkCategory("instagram");

/* ========================================
   32. HEADER CONNECTION
   메인페이지와 WORK 연결
======================================== */

const workOpenButton = document.querySelector("[data-work-open]");
const workBackButton = document.querySelector("[data-work-back]");

/* WORK 메뉴 클릭 */

workOpenButton?.addEventListener("click", (e) => {
    e.preventDefault();

    // 메인페이지 Lenis 스크롤 정지
    if (workPage.hidden && typeof lenis !== "undefined") {
        lenis.stop();
    }

    // WORK 페이지 열기
    openWork();
    setWorkCategory("instagram");

    // Back 버튼 표시
    if (workBackButton) {
        workBackButton.hidden = false;
    }

    document.body.classList.add("is-work-open");
});

/* 메인페이지 복귀 */

function returnFromWork() {
    if (workPage.hidden) return;

    // WORK 페이지 닫기
    closeWork();

    // Back 버튼 숨기기
    if (workBackButton) {
        workBackButton.hidden = true;
    }

    document.body.classList.remove("is-work-open");

    // 메인페이지 스크롤 재시작
    if (typeof lenis !== "undefined") {
        lenis.start();
    }
}

/* Back 버튼 클릭 */

workBackButton?.addEventListener("click", (e) => {
    e.preventDefault();

    returnFromWork();
});

/* WORK에서 다른 헤더 페이지로 이동 */

document.addEventListener(
    "click",
    (e) => {
        if (workPage.hidden) return;

        if (
            e.target.closest(
                "[data-contact-open], [data-note-open], [data-about-open], [data-portfolio-open]",
            )
        ) {
            returnFromWork();
        }
    },
    true,
);
