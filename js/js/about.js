/* ========================================
   ABOUT
======================================== */

const about = document.querySelector(".about");
const aboutInner = document.querySelector(".about_inner");
const aboutMove = document.querySelector(".about_move");

if (about && aboutInner && aboutMove) {
    /* ========================================
       01. 설정값
    ======================================== */

    // 이미지 이동 민감도
    const moveSpeed = 1.5;

    // 마우스와 Move 이미지 사이 간격
    const moveOffsetX = 20;
    const moveOffsetY = 15;

    // 페이지 진입 후 이미지 이동 활성화 시간
    const startDelay = 1200;

    // 자동 이동에 필요한 전체 이미지 이동 거리
    const autoDistance = 360;

    // 최소 움직여야 하는 이미지 개수
    const minMovedPieces = 4;

    // 이미지 하나당 최소 이동 거리
    const minPieceDistance = 60;

    // 폴라로이드를 충분히 치웠을 때 자동 이동하는 거리
    const photoRevealDistance = 450;

    // 자동 이동 후 자기소개가 나타나는 시간
    const revealDelay = 300;

    /* ========================================
       02. 초기 상태
    ======================================== */

    // 이전 마우스 위치
    let lastX = 0;
    let lastY = 0;

    // 이전에 마우스를 올려놓았던 이미지
    let lastPiece = null;

    // 이미지 이동 여부
    let hasMoved = false;

    // 이미지 이동 가능 여부
    let isReady = false;

    // 자동 이동 시작 여부
    let isFinished = false;

    /* ========================================
       03. 페이지 진입 시 초기 설정
    ======================================== */

    // 페이지에 들어오면 Move 이미지 표시
    aboutMove.classList.add("is-visible");

    // 3초 후 이미지 이동 활성화

    setTimeout(() => {
        isReady = true;

        aboutInner.classList.add("is-ready");
    }, startDelay);

    /* ========================================
       04. 나머지 이미지 자동 이동
    ======================================== */

    function autoMove() {
        // 중복 실행 방지
        if (isFinished) return;

        isFinished = true;

        // 자동 이동 상태 추가
        aboutInner.classList.add("is-auto");

        // Move 이미지 숨기기
        aboutMove.classList.remove("is-visible");

        // 모든 콜라주 이미지 가져오기
        const pieces = aboutInner.querySelectorAll(".about_piece");

        pieces.forEach((piece) => {
            // 기존 CSS에서 최종 이동 거리 가져오기

            const style = getComputedStyle(piece);

            const x = parseFloat(style.getPropertyValue("--move-x")) || 0;

            const y = parseFloat(style.getPropertyValue("--move-y")) || 0;

            // 지정된 최종 위치로 이동

            piece.style.setProperty("--drag-x", `${x}px`);

            piece.style.setProperty("--drag-y", `${y}px`);

            // 지정된 최종 회전 각도 적용

            piece.style.setProperty("--progress", 1);
        });

        // 이미지들이 흩어지면서 자기소개 표시

        setTimeout(() => {
            aboutInner.classList.add("is-open");
        }, revealDelay);
    }

    /* ========================================
       05. 마우스 움직임 감지
    ======================================== */

    about.addEventListener("mousemove", (e) => {
        // 자동 이동이 시작되면 마우스 인터랙션 종료
        if (isFinished) return;

        // 현재 마우스 위치
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        // ABOUT INNER 위치
        const rect = aboutInner.getBoundingClientRect();

        /* ========================================
           MOVE 이미지가 마우스를 따라다니는 효과
        ======================================== */

        aboutMove.style.left = `${mouseX - rect.left + moveOffsetX}px`;

        aboutMove.style.top = `${mouseY - rect.top + moveOffsetY}px`;

        // 이미지를 움직이기 전까지 Move 표시

        if (!hasMoved) {
            aboutMove.classList.add("is-visible");
        }

        /* ========================================
           처음 3초 동안 이미지 이동 제한
        ======================================== */

        if (!isReady) {
            lastPiece = null;

            lastX = mouseX;
            lastY = mouseY;

            return;
        }

        /* ========================================
           현재 마우스가 올라가 있는 이미지 확인
        ======================================== */

        const piece = e.target.closest(".about_piece");

        // 이미지가 없거나 클립 메모지라면 이동하지 않음

        if (!piece || piece.classList.contains("about_paper")) {
            lastPiece = null;

            lastX = mouseX;
            lastY = mouseY;

            return;
        }

        // 처음 이미지에 마우스를 올렸을 때는 움직이지 않음

        if (lastPiece !== piece) {
            lastPiece = piece;

            lastX = mouseX;
            lastY = mouseY;

            return;
        }

        /* ========================================
           마우스 이동 거리 계산
        ======================================== */

        const deltaX = mouseX - lastX;
        const deltaY = mouseY - lastY;

        // 마우스가 움직이지 않았다면 실행하지 않음

        if (deltaX === 0 && deltaY === 0) return;

        /* ========================================
           사용자가 직접 이미지 움직이기
        ======================================== */

        // 이미지의 현재 이동 위치

        let x = Number(piece.dataset.x || 0);
        let y = Number(piece.dataset.y || 0);

        // 마우스 움직임에 따라 이미지 이동

        x += deltaX * moveSpeed;
        y += deltaY * moveSpeed;

        // 이동한 위치 저장

        piece.dataset.x = x;
        piece.dataset.y = y;

        // CSS에 이동 위치 전달

        piece.style.setProperty("--drag-x", `${x}px`);

        piece.style.setProperty("--drag-y", `${y}px`);

        // 이동 거리에 따라 이미지 회전

        const distance = Math.hypot(x, y);

        const progress = Math.min(distance / 400, 1);

        piece.style.setProperty("--progress", progress);

        /* ========================================
           MOVE 이미지 숨기기
        ======================================== */

        hasMoved = true;

        aboutMove.classList.remove("is-visible");

        /* ========================================
           이미지가 충분히 흩어졌는지 확인
        ======================================== */

        // 메모지를 제외한 모든 오브제

        const pieces = aboutInner.querySelectorAll(".about_piece:not(.about_paper)");

        // 충분히 이동한 이미지 개수

        let movedCount = 0;

        // 전체 이미지 이동 거리

        let totalDistance = 0;

        // 각 이미지가 처음 위치에서 얼마나 이동했는지 확인

        pieces.forEach((item) => {
            const itemX = Number(item.dataset.x || 0);
            const itemY = Number(item.dataset.y || 0);

            const itemDistance = Math.hypot(itemX, itemY);

            // 전체 이미지 이동 거리 계산

            totalDistance += itemDistance;

            // 일정 거리 이상 움직인 이미지 개수 확인

            if (itemDistance >= minPieceDistance) {
                movedCount++;
            }
        });

        /* ========================================
           폴라로이드 사진 이동 거리 확인
        ======================================== */

        const photo = aboutInner.querySelector(".about_photo");

        const photoDistance = photo
            ? Math.hypot(Number(photo.dataset.x || 0), Number(photo.dataset.y || 0))
            : 0;

        /* ========================================
           나머지 이미지 자동 이동 실행
        ======================================== */

        // 이미지가 최소 3개 이상 충분히 흩어졌거나
        // 폴라로이드 사진을 충분히 치운 경우 실행

        if (
            (movedCount >= minMovedPieces && totalDistance >= autoDistance) ||
            photoDistance >= photoRevealDistance
        ) {
            autoMove();
        }

        // 현재 마우스 위치 저장

        lastX = mouseX;
        lastY = mouseY;
    });

    /* ========================================
       06. ABOUT 영역에서 마우스가 벗어났을 때
    ======================================== */

    about.addEventListener("mouseleave", () => {
        lastPiece = null;

        aboutMove.classList.remove("is-visible");
    });
}
