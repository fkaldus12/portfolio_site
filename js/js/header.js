/* ==============================
   ABOUT ICON ANIMATION
   마우스 좌표에 따라 눈동자 이동
============================== */

document.addEventListener("pointermove", (e) => {
    const eyes = document.querySelectorAll(".nav-about .eye");

    eyes.forEach((eye) => {
        const pupil = eye.querySelector(".pupil");
        const rect = eye.getBoundingClientRect();

        // 각각의 눈 중심 좌표
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;

        // 눈 중심에서 마우스까지의 거리
        const dx = e.clientX - eyeX;
        const dy = e.clientY - eyeY;

        // 마우스가 위치한 방향의 각도
        const angle = Math.atan2(dy, dx);

        // 눈동자가 테두리 밖으로 벗어나지 않도록 이동 범위 제한
        const maxX = 1.5;
        const maxY = 3.5;

        // 마우스가 눈 가까이에 있을 때 이동량 감소
        const distance = Math.min(Math.hypot(dx, dy) / 12, 1);

        // 눈동자의 실제 이동 위치 계산
        const moveX = Math.cos(angle) * maxX * distance;
        const moveY = Math.sin(angle) * maxY * distance;

        // 눈동자 이동 적용
        pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
