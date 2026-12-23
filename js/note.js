/* ========================================
    NOTE
======================================== */

(() => {
    /* ========================================
        ELEMENT
    ======================================== */

    const note = document.querySelector("#note");

    if (!note) return;

    const memo = note.querySelector(".note_memo");
    const pencil = note.querySelector(".note_pencil");
    const canvas = note.querySelector(".note_canvas");
    const backdrop = note.querySelector(".note_backdrop");

    const ctx = canvas.getContext("2d");

    /* HOME 이미지 */

    const homeMemo = document.querySelector('#home [data-item="memo"]');

    const homePencil = document.querySelector('#home [data-item="pencil"]');

    /* HEADER */

    const noteButton = document.querySelector("[data-note-open]");
    const backButton = document.querySelector("[data-note-back]");

    /* ========================================
        SETTING
    ======================================== */

    const duration = 700;
    const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

    const color = "rgba(51, 46, 40, 0.85)";
    const lineWidth = 1.5;

    // 연필 시작 위치
    const startX = 0.47;
    const startY = 0.25;

    let state = "closed";
    let isDrawing = false;
    let pointerId = null;
    let lastPoint = null;
    let canvasReady = false;

    /* ========================================
        CANVAS SETTING
    ======================================== */

    function setupCanvas() {
        if (canvasReady) return;

        const ratio = window.devicePixelRatio || 1;

        canvas.width = canvas.clientWidth * ratio;
        canvas.height = canvas.clientHeight * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        canvasReady = true;
    }

    /* ========================================
        PENCIL MOVE
    ======================================== */

    function movePencil(x, y) {
        pencil.style.left = canvas.offsetLeft + x + "px";
        pencil.style.top = canvas.offsetTop + y + "px";
    }

    /* ========================================
        MOUSE POSITION
    ======================================== */

    function getPoint(e) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    }

    /* ========================================
        DRAW
    ======================================== */

    function draw(point) {
        ctx.beginPath();

        if (lastPoint) {
            ctx.moveTo(lastPoint.x, lastPoint.y);
            ctx.lineTo(point.x, point.y);

            ctx.stroke();
        } else {
            ctx.arc(point.x, point.y, lineWidth / 2, 0, Math.PI * 2);

            ctx.fill();
        }

        lastPoint = point;
    }

    function stopDrawing() {
        if (pointerId !== null && canvas.hasPointerCapture(pointerId)) {
            canvas.releasePointerCapture(pointerId);
        }

        isDrawing = false;
        pointerId = null;
        lastPoint = null;
    }

    /* ========================================
        IMAGE FRAME
        이미지의 실제 위치, 크기, 회전값 계산
    ======================================== */

    function getImageFrame(element) {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);

        let width = parseFloat(style.width);
        let height = parseFloat(style.height);

        // 이미지가 contain일 때 실제 이미지 영역 계산
        if (style.objectFit === "contain" && element.naturalWidth && element.naturalHeight) {
            const ratio = Math.min(width / element.naturalWidth, height / element.naturalHeight);

            width = element.naturalWidth * ratio;
            height = element.naturalHeight * ratio;
        }

        // 이미지 중심 좌표
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // 기존 회전 및 확대 비율
        const matrix =
            style.transform === "none" ? new DOMMatrix() : new DOMMatrix(style.transform);

        return {
            left: `${centerX - width / 2}px`,
            top: `${centerY - height / 2}px`,

            width: `${width}px`,
            height: `${height}px`,

            transform: `matrix(
                ${matrix.a},
                ${matrix.b},
                ${matrix.c},
                ${matrix.d},
                0,
                0
            )`,
        };
    }

    /* ========================================
        IMAGE FLIGHT
        이미지 이동 / 확대 / 회전
    ======================================== */

    function fly(image, from, to) {
        const start = getImageFrame(from);
        const end = getImageFrame(to);

        const clone = image.cloneNode();

        // 기존 이미지의 인라인 위치값 제거
        clone.removeAttribute("style");

        clone.className = "note_flight";
        clone.style.objectFit = "fill";
        clone.style.transformOrigin = "center center";

        document.body.appendChild(clone);

        const animation = clone.animate([start, end], {
            duration: duration,
            easing: easing,
            fill: "forwards",
        });

        return animation.finished;
    }

    /* 이동용 이미지 모두 삭제 */

    function clearFlights() {
        document.querySelectorAll(".note_flight").forEach((clone) => clone.remove());
    }

    /* ========================================
        SCROLL LOCK
        스크롤바 공간은 유지하고 스크롤만 정지
    ======================================== */

    function lockScroll() {
        document.body.classList.add("note_is_open");

        const root = document.documentElement;
        root.classList.add("note-scroll-locked");

        if (typeof lenis !== "undefined") {
            lenis.stop();
        }
    }

    function unlockScroll() {
        document.body.classList.remove("note_is_open");

        const root = document.documentElement;
        root.classList.remove("note-scroll-locked");

        if (typeof lenis !== "undefined") {
            lenis.start();
        }
    }

    /* 화면 위치 계산 대기 */

    function nextFrame() {
        return new Promise((resolve) => {
            requestAnimationFrame(resolve);
        });
    }

    /* ========================================
        RESTORE HOME
        메인페이지 상태 복구
    ======================================== */

    function restoreHome() {
        homeMemo?.classList.remove("note_source_hidden");
        homePencil?.classList.remove("note_source_hidden");

        note.classList.remove("is_open", "is_ready");

        note.hidden = true;

        if (backButton) {
            backButton.hidden = true;
        }

        clearFlights();

        unlockScroll();

        state = "closed";
    }

    /* ========================================
        OPEN NOTE
    ======================================== */

    async function openNote() {
        if (state !== "closed") return;
        if (!homeMemo || !homePencil) return;

        state = "opening";

        clearFlights();

        try {
            // 이미지 로딩 대기
            await Promise.all([memo.decode(), pencil.decode()]);

            note.hidden = false;

            lockScroll();

            // 스크롤 잠금 후 레이아웃 계산 대기
            await nextFrame();
            await nextFrame();

            note.classList.add("is_open");

            // Back 메뉴 표시
            if (backButton) {
                backButton.hidden = false;
            }

            setupCanvas();

            // 연필 처음 위치
            movePencil(canvas.clientWidth * startX, canvas.clientHeight * startY);

            // 이동 애니메이션 시작
            const flights = [fly(memo, homeMemo, memo), fly(pencil, homePencil, pencil)];

            // HOME 원래 이미지 숨기기
            homeMemo.classList.add("note_source_hidden");
            homePencil.classList.add("note_source_hidden");

            await Promise.all(flights);

            // 실제 NOTE 표시
            note.classList.add("is_ready");

            // 실제 이미지 표시 후 복제 이미지 삭제
            clearFlights();

            state = "open";
        } catch (error) {
            console.error("NOTE OPEN ERROR:", error);

            restoreHome();
        }
    }

    /* ========================================
        CLOSE NOTE
    ======================================== */

    async function closeNote() {
        if (state !== "open") return;

        state = "closing";

        stopDrawing();

        try {
            // 현재 연필과 메모지 위치부터 이동 시작
            const flights = [fly(memo, memo, homeMemo), fly(pencil, pencil, homePencil)];

            // 실제 NOTE 화면 숨기기
            note.classList.remove("is_ready", "is_open");

            await Promise.all(flights);
        } catch (error) {
            console.error("NOTE CLOSE ERROR:", error);
        } finally {
            // 애니메이션 완료 후 메인페이지 복구
            restoreHome();
        }
    }

    /* 열린 NOTE에서 다른 헤더 페이지로 이동 */
    document.addEventListener(
        "click",
        (event) => {
            if (state !== "open") return;

            const nextButton = event.target.closest(
                "[data-about-open], [data-portfolio-open], [data-work-open], [data-contact-open]",
            );
            if (!nextButton) return;

            event.preventDefault();
            event.stopImmediatePropagation();
            closeNote().then(() => nextButton.click());
        },
        true,
    );

    /* ========================================
        HEADER EVENT
    ======================================== */

    noteButton?.addEventListener("click", (e) => {
        e.preventDefault();

        if (state === "open") closeNote();
        else if (state === "closed") openNote();
    });

    backButton?.addEventListener("click", (e) => {
        e.preventDefault();

        closeNote();
    });

    /* ========================================
        BACKDROP EVENT
    ======================================== */

    backdrop.addEventListener("click", () => {
        if (homeMemo && homePencil) {
            closeNote();
        }
    });

    /* ========================================
        DRAWING START
    ======================================== */

    canvas.addEventListener("pointerdown", (e) => {
        if (state !== "open" || e.button !== 0) return;

        isDrawing = true;
        pointerId = e.pointerId;
        lastPoint = null;

        canvas.setPointerCapture(e.pointerId);

        draw(getPoint(e));
    });

    /* ========================================
        DRAWING MOVE
    ======================================== */

    window.addEventListener("pointermove", (e) => {
        if (state !== "open") return;

        const point = getPoint(e);

        // 메모지 밖에서도 연필 이동 가능
        movePencil(point.x, point.y);

        if (!isDrawing || e.pointerId !== pointerId) return;

        // 메모지 내부에서만 그림 그리기
        if (
            point.x < 0 ||
            point.x > canvas.clientWidth ||
            point.y < 0 ||
            point.y > canvas.clientHeight
        ) {
            lastPoint = null;

            return;
        }

        draw(point);
    });

    /* ========================================
        DRAWING END
    ======================================== */

    window.addEventListener("pointerup", (e) => {
        if (e.pointerId === pointerId) {
            stopDrawing();
        }
    });

    window.addEventListener("pointercancel", (e) => {
        if (e.pointerId === pointerId) {
            stopDrawing();
        }
    });

    /* ========================================
        STANDALONE PREVIEW
        note.html 단독 실행
    ======================================== */

    if (!homeMemo || !homePencil) {
        note.hidden = false;

        note.classList.add("is_open", "is_ready");

        setupCanvas();

        movePencil(canvas.clientWidth * startX, canvas.clientHeight * startY);

        state = "open";
    }
})();
