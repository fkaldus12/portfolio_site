(() => {
    const loading = document.querySelector("#loading");
    const circle = loading?.querySelector(".circle path");
    const walkerArea = document.querySelector(".walker-area");
    const walker = walkerArea?.querySelector(".walker");
    const main = document.querySelector("#main");

    function showMain() {
        if (loading) loading.hidden = true;
        if (walkerArea) walkerArea.hidden = true;
        main?.classList.add("show");
        document.body.classList.remove("is-loading");
    }

    if (!circle || !walker || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showMain();
        return;
    }

    circle.addEventListener("animationend", () => {
        walker.classList.remove("right");
        walker.classList.add("stop");
        loading.classList.add("hide");
    }, { once: true });

    loading.addEventListener("transitionend", (event) => {
        if (event.target !== loading || event.propertyName !== "opacity") return;
        document.body.classList.add("is-greeting");
        walker.classList.add("exit");
    });

    walker.addEventListener("animationend", (event) => {
        if (event.animationName === "walk-down") showMain();
    });

    loading.classList.add("start");
    walker.classList.add("right");
})();