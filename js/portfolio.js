document.addEventListener("DOMContentLoaded", () => {
    /* ========================================
       ELEMENTS
    ======================================== */

    const page = document.querySelector("#portfolioPage");

    if (!page) return;

    const finder = page.querySelector(".portfolio_finder");
    const items = page.querySelector(".portfolio_items");
    const title = page.querySelector(".portfolio_current_title");
    const path = page.querySelector(".portfolio_path");
    const count = page.querySelector(".portfolio_item_count");

    const prev = page.querySelector(".portfolio_prev");
    const next = page.querySelector(".portfolio_next");

    const viewButton = page.querySelector(".portfolio_view_button");

    const detailOverlay = page.querySelector(".portfolio_detail_overlay");

    const searchArea = page.querySelector(".portfolio_search_area");

    const searchInput = page.querySelector(".portfolio_search_input");

    const sizeRange = page.querySelector(".portfolio_size_range");

    /* ========================================
       IMAGE PATH
    ======================================== */

    const imagePath = {
        folder: "img/portfolio/folder.png",
        folderSmall: "img/portfolio/folder_small.png",
        desktop: "img/portfolio/desktop.png",
        home: "img/portfolio/home.png",
        cloud: "img/portfolio/cloud.png",
    };

    /* ========================================
       FOLDER NAMES
    ======================================== */

    const folderNames = {
        desktop: "Desktop",
        web: "Web Design",
        graphic: "Graphic Design",
        detail: "Detail Page",
        video: "Video",
    };

    const folderKeys = ["web", "graphic", "detail", "video"];

    /* ========================================
       PROJECT DATA

       thumbnail : 목록 썸네일
       image     : 상세 이미지
       description : 작업물 설명
       tool      : 사용 프로그램
       period    : 제작 기간
       link      : 외부 링크
    ======================================== */

    const projects = {
        /* WEB DESIGN */

        web: [
            {
                name: "C.P. COMPANY",
                thumbnail: "",
                image: "",
                description: "",
                tool: "HTML, CSS, JavaScript, Figma",
                period: "",
                link: "",
            },
            {
                name: "Personal Portfolio",
                thumbnail: "",
                image: "",
                description: "",
                tool: "HTML, CSS, JavaScript, Figma",
                period: "",
                link: "",
            },
        ],

        /* GRAPHIC DESIGN */

        graphic: [
            {
                name: "Banner Design 01",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
            {
                name: "Banner Design 02",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
            {
                name: "Poster Design 01",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
            {
                name: "Poster Design 02",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
        ],

        /* DETAIL PAGE */

        detail: [
            {
                name: "Detail Page 01",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
            {
                name: "Detail Page 02",
                thumbnail: "",
                image: "",
                description: "",
                tool: "",
                period: "",
                link: "",
            },
        ],

        /* VIDEO */

        video: [
            {
                name: "After Effects",
                thumbnail: "",
                image: "",
                description: "",
                tool: "After Effects",
                period: "",
                link: "",
            },
            {
                name: "Premiere Pro",
                thumbnail: "",
                image: "",
                description: "",
                tool: "Premiere Pro",
                period: "",
                link: "",
            },
        ],
    };

    /* ========================================
       CURRENT STATE
    ======================================== */

    let currentFolder = "desktop";

    let currentView = "grid";

    let history = ["desktop"];

    let historyIndex = 0;

    let lastDetailTrigger = null;

    /* ========================================
       IMAGE ERROR HANDLING
    ======================================== */

    page.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
            img.style.visibility = "hidden";
        });
    });

    /* ========================================
       ICLOUD SPARK INTERACTION

       클릭해도 다른 페이지로 이동하지 않음
    ======================================== */

    function createSpark(button) {
        button.querySelector(".portfolio_spark")?.remove();

        const spark = document.createElement("span");

        spark.className = "portfolio_spark";

        spark.setAttribute("aria-hidden", "true");

        const rayCount = 8;

        for (let i = 0; i < rayCount; i++) {
            const ray = document.createElement("i");

            const angle = (360 / rayCount) * i;

            const length = 9 + (i % 3) * 3;

            const radius = 7 + (i % 2) * 3;

            ray.style.setProperty("--angle", `${angle}deg`);

            ray.style.setProperty("--ray-length", `${length}px`);

            ray.style.setProperty("--ray-radius", `${radius}px`);

            spark.appendChild(ray);
        }

        button.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 650);
    }

    /* ========================================
       GET CURRENT ITEMS
    ======================================== */

    function getCurrentItems() {
        if (currentFolder === "desktop") {
            return folderKeys.map((key) => ({
                type: "folder",

                key: key,

                name: folderNames[key],
            }));
        }

        return (projects[currentFolder] || []).map((project) => ({
            ...project,

            type: "project",

            category: currentFolder,
        }));
    }

    /* ========================================
       FALLBACK IMAGES
    ======================================== */

    function createFolderFallback() {
        const fallback = document.createElement("span");

        fallback.className = "portfolio_folder_fallback";

        return fallback;
    }

    function createFileFallback() {
        const fallback = document.createElement("span");

        fallback.className = "portfolio_file_fallback";

        fallback.textContent = "▤";

        return fallback;
    }

    /* ========================================
       RENDER ITEMS
    ======================================== */

    function renderItems() {
        items.replaceChildren();

        const keyword = searchInput.value.trim().toLowerCase();

        const currentItems = getCurrentItems().filter((item) =>
            item.name.toLowerCase().includes(keyword),
        );

        currentItems.forEach((item) => {
            const button = document.createElement("button");

            button.type = "button";

            button.className = "portfolio_item";

            /* 이미지 공간 */
            const imageBox = document.createElement("span");

            imageBox.className = "portfolio_item_image";

            /* 이름 */
            const name = document.createElement("span");

            name.className = "portfolio_item_name";

            name.textContent = item.name;

            /* 이미지 경로 */
            const imageSrc =
                item.type === "folder" ? imagePath.folder : item.thumbnail || item.image;

            /* 이미지 출력 */
            if (imageSrc) {
                const image = document.createElement("img");

                image.src = imageSrc;

                image.alt = "";

                image.addEventListener(
                    "error",
                    () => {
                        if (item.type === "folder") {
                            imageBox.replaceChildren(createFolderFallback());
                        } else {
                            imageBox.replaceChildren(createFileFallback());
                        }
                    },
                    { once: true },
                );

                imageBox.appendChild(image);
            } else {
                if (item.type === "folder") {
                    imageBox.appendChild(createFolderFallback());
                } else {
                    imageBox.appendChild(createFileFallback());
                }
            }

            button.append(imageBox, name);

            /* 폴더 / 작업물 클릭 */
            button.addEventListener("click", () => {
                if (item.type === "folder") {
                    goToFolder(item.key);
                } else {
                    lastDetailTrigger = button;

                    openDetail(item);
                }
            });

            items.appendChild(button);
        });

        /* 검색 결과 없음 */
        if (currentItems.length === 0) {
            const empty = document.createElement("p");

            empty.className = "portfolio_empty";

            empty.textContent = "No items";

            items.appendChild(empty);
        }

        /* 아이템 개수 */
        count.textContent = `${currentItems.length} ${
            currentItems.length === 1 ? "item" : "items"
        }`;
    }

    /* ========================================
       RENDER PATH
    ======================================== */

    function renderPath() {
        path.replaceChildren();

        function addPath(iconSrc, label, callback) {
            const button = document.createElement("button");

            button.type = "button";

            const image = document.createElement("img");

            image.src = iconSrc;

            image.alt = "";

            const text = document.createElement("span");

            text.textContent = label;

            image.addEventListener("error", () => {
                image.style.visibility = "hidden";
            });

            button.append(image, text);

            button.addEventListener("click", callback);

            path.appendChild(button);
        }

        function addArrow() {
            const arrow = document.createElement("span");

            arrow.className = "portfolio_path_arrow";

            arrow.textContent = "›";

            path.appendChild(arrow);
        }

        /* HOME */
        addPath(imagePath.home, "Home", () => goToFolder("desktop"));

        addArrow();

        /* DESKTOP */
        addPath(imagePath.desktop, "Desktop", () => goToFolder("desktop"));

        /* CURRENT FOLDER */
        if (currentFolder !== "desktop") {
            addArrow();

            addPath(imagePath.folderSmall, folderNames[currentFolder], () =>
                goToFolder(currentFolder),
            );
        }
    }

    /* ========================================
       GO TO FOLDER
    ======================================== */

    function goToFolder(folder, saveHistory = true) {
        if (!folderNames[folder]) return;

        /* HISTORY */
        if (saveHistory && folder !== currentFolder) {
            history = history.slice(0, historyIndex + 1);

            history.push(folder);

            historyIndex = history.length - 1;
        }

        currentFolder = folder;

        /* SEARCH RESET */
        searchInput.value = "";

        searchArea.hidden = true;

        /* TITLE */
        title.textContent = folderNames[folder];

        /* SIDEBAR ACTIVE */
        page.querySelectorAll(".portfolio_category[data-folder]").forEach((button) => {
            button.classList.toggle("is_active", button.dataset.folder === folder);
        });

        /* RENDER */
        renderItems();

        renderPath();

        /* SCROLL RESET */
        page.querySelector(".portfolio_content").scrollTop = 0;

        /* HISTORY BUTTONS */
        prev.disabled = historyIndex <= 0;

        next.disabled = historyIndex >= history.length - 1;
    }

    /* ========================================
       DETAIL OPEN
    ======================================== */

    function openDetail(project) {
        const detailImage = page.querySelector(".portfolio_detail_image");

        const placeholder = page.querySelector(".portfolio_detail_placeholder");

        const detailMeta = page.querySelector(".portfolio_detail_meta");

        const detailLink = page.querySelector(".portfolio_detail_link");

        /* TITLE */
        page.querySelector("#portfolioDetailTitle").textContent = project.name;

        /* CATEGORY */
        page.querySelector(".portfolio_detail_category").textContent =
            folderNames[project.category];

        /* NAME */
        page.querySelector(".portfolio_detail_name").textContent = project.name;

        /* DESCRIPTION */
        page.querySelector(".portfolio_detail_description").textContent = project.description || "";

        /* IMAGE */
        detailImage.hidden = !project.image;

        placeholder.hidden = !!project.image;

        detailImage.alt = project.name;

        detailImage.onerror = () => {
            detailImage.hidden = true;

            placeholder.hidden = false;
        };

        if (project.image) {
            detailImage.src = project.image;
        } else {
            detailImage.removeAttribute("src");
        }

        /* PROJECT INFORMATION */
        detailMeta.replaceChildren();

        function addMeta(label, value) {
            if (!value) return;

            const row = document.createElement("div");

            const dt = document.createElement("dt");

            const dd = document.createElement("dd");

            dt.textContent = label;

            dd.textContent = value;

            row.append(dt, dd);

            detailMeta.appendChild(row);
        }

        addMeta("Tool", project.tool);

        addMeta("Period", project.period);

        /* PROJECT LINK */
        if (project.link) {
            detailLink.href = project.link;

            detailLink.hidden = false;
        } else {
            detailLink.removeAttribute("href");

            detailLink.hidden = true;
        }

        /* 기존 Finder 화면 유지 */
        finder.inert = true;

        detailOverlay.hidden = false;

        page.querySelector(".portfolio_detail_back").focus({ preventScroll: true });
    }

    /* ========================================
       DETAIL CLOSE
    ======================================== */

    function closeDetail(restoreFocus = true) {
        detailOverlay.hidden = true;

        finder.inert = false;

        if (restoreFocus && lastDetailTrigger) {
            lastDetailTrigger.focus({
                preventScroll: true,
            });
        }
    }

    /* ========================================
       SIDEBAR CLICK
    ======================================== */

    page.querySelectorAll(".portfolio_category[data-folder]").forEach((button) => {
        button.addEventListener("click", () => {
            const folder = button.dataset.folder;

            /* ICLOUD
               다른 화면으로 이동하지 않음 */

            if (folder === "archive") {
                createSpark(button);

                return;
            }

            goToFolder(folder);
        });
    });

    /* ========================================
       HOME
       Desktop 첫 화면으로 복귀
    ======================================== */

    page.querySelector(".portfolio_home").addEventListener("click", () => {
        goToFolder("desktop");
    });

    /* ========================================
       RED WINDOW BUTTON
    ======================================== */

    page.querySelector(".portfolio_window_close").addEventListener("click", () => {
        goToFolder("desktop");
    });

    /* ========================================
       PREVIOUS / NEXT
    ======================================== */

    prev.addEventListener("click", () => {
        if (historyIndex <= 0) return;

        historyIndex--;

        goToFolder(history[historyIndex], false);
    });

    next.addEventListener("click", () => {
        if (historyIndex >= history.length - 1) return;

        historyIndex++;

        goToFolder(history[historyIndex], false);
    });

    /* ========================================
       VIEW BUTTON
       Grid / List 전환
    ======================================== */

    viewButton.addEventListener("click", () => {
        currentView = currentView === "grid" ? "list" : "grid";

        items.classList.toggle("is_list", currentView === "list");

        viewButton.setAttribute("aria-pressed", String(currentView === "list"));
    });

    /* ========================================
       SEARCH BUTTON
    ======================================== */

    page.querySelector(".portfolio_search_button").addEventListener("click", () => {
        searchArea.hidden = !searchArea.hidden;

        if (!searchArea.hidden) {
            searchInput.focus();
        } else {
            searchInput.value = "";

            renderItems();
        }
    });

    /* ========================================
       SEARCH INPUT
    ======================================== */

    searchInput.addEventListener("input", () => {
        renderItems();
    });

    /* ========================================
       ICON SIZE RANGE
    ======================================== */

    sizeRange.addEventListener("input", () => {
        finder.style.setProperty("--folder-width", `${sizeRange.value}px`);
    });

    /* ========================================
       DETAIL BACK
    ======================================== */

    page.querySelector(".portfolio_detail_back").addEventListener("click", () => {
        closeDetail();
    });

    /* ========================================
       DETAIL CLOSE
    ======================================== */

    page.querySelector(".portfolio_detail_close").addEventListener("click", () => {
        closeDetail();
    });

    /* 상세 창 바깥 클릭 */
    detailOverlay.addEventListener("click", (event) => {
        if (event.target === detailOverlay) {
            closeDetail();
        }
    });

    /* ========================================
       ESC KEY
    ======================================== */

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;

        if (!detailOverlay.hidden) {
            closeDetail();

            return;
        }

        if (!searchArea.hidden) {
            searchArea.hidden = true;

            searchInput.value = "";

            renderItems();
        }
    });

    /* ========================================
       INITIALIZE
    ======================================== */

    goToFolder("desktop", false);
});
