(() => {
    const loading = document.querySelector("#loading");
    const circle = loading?.querySelector(".circle path");
    const walkerArea = document.querySelector(".walker-area");
    const walker = walkerArea?.querySelector(".walker");
    const bubble = document.querySelector(".home_scroll_bubble");
    const main = document.querySelector("#main");

    function showMain() {
        if (loading) loading.hidden = true;
        if (walkerArea) walkerArea.hidden = true;
        // 복원된 스크롤 위치가 첫 장면의 말풍선을 숨기지 않도록 먼저 동기화한다.
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.querySelector("#home")?.refreshHome?.();
        main?.classList.add("show");
        document.body.classList.remove("is-loading");
        document.dispatchEvent(new Event("home:ready"));
    }

    if (!circle || !walker || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showMain();
        return;
    }

    function syncVisibility() {
        document.body.classList.toggle("loading-paused", document.hidden);
    }

    async function waitForMotion(element) {
        await Promise.allSettled(element.getAnimations().map((animation) => animation.finished));
    }

    async function playLoading() {
        document.addEventListener("visibilitychange", syncVisibility);
        syncVisibility();
        const ready = bubble?.decode().catch(() => {});
        loading.classList.add("start");
        walker.classList.add("right");
        await Promise.all([waitForMotion(circle), waitForMotion(walker)]);

        walker.classList.replace("right", "stop");
        await ready;
        loading.classList.add("hide");
        await waitForMotion(loading);

        document.body.classList.add("is-greeting");
        walker.classList.add("exit");
        await waitForMotion(walker);
    }

    playLoading().finally(() => {
        document.removeEventListener("visibilitychange", syncVisibility);
        document.body.classList.remove("loading-paused");
        showMain();
    });
})();
