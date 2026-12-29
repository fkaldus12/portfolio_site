document.addEventListener("DOMContentLoaded", () => {
    /* ========================================
     01. ELEMENTS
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

    const searchArea = page.querySelector(".portfolio_search_area");

    const searchInput = page.querySelector(".portfolio_search_input");

    const sizeRange = page.querySelector(".portfolio_size_range");

    const sparks = finder.querySelector(".home_sparks");

    /* ========================================
     DETAIL POPUP ELEMENTS
  ======================================== */

    const detailOverlay = page.querySelector(".portfolio_detail_overlay");

    const detailWindow = page.querySelector(".portfolio_detail_window");

    const detailContent = page.querySelector(".portfolio_detail_content");

    const detailTitle = page.querySelector("#portfolioDetailTitle");

    const detailInfo = page.querySelector(".portfolio_detail_info");

    const detailFileName = page.querySelector(".portfolio_detail_filename");

    const videoIntro = page.querySelector(".portfolio_video_intro");

    const videoPlayback = page.querySelector(".portfolio_video_playback");

    const videoElement = page.querySelector(".portfolio_video_player");

    const videoPlayButton = page.querySelector(".portfolio_video_play_button");

    const videoIntroText = page.querySelector(".portfolio_video_intro_text");

    const videoDirection = page.querySelector(".portfolio_video_direction");

    const videoRole = page.querySelector(".portfolio_video_role");

    const videoTools = page.querySelector(".portfolio_video_tools");

    const detailImage = page.querySelector(".portfolio_detail_image");

    const detailVisual = page.querySelector(".portfolio_detail_visual");
    const imageCount = detailVisual.querySelector(".portfolio_image_count");

    const detailImageViewer = page.querySelector(".portfolio_detail_image_viewer");
    const detailImageViewerImage = page.querySelector(".portfolio_detail_image_viewer_image");
    const planImageStack = page.querySelector(".portfolio_plan_image_stack");
    const detailImageViewerClose = page.querySelector(".portfolio_detail_image_viewer_close");
    const detailImageViewerTop = page.querySelector(".portfolio_detail_image_viewer_top");
    const detailImageZoomButton = page.querySelector(".portfolio_detail_zoom_button");
    let detailImageViewerReturnFocus = detailImageZoomButton;

    const detailScroll = page.querySelector(".portfolio_detail_scroll");

    const detailPlaceholder = page.querySelector(".portfolio_detail_placeholder");

    const detailProjectType = page.querySelector(".portfolio_detail_project_type");
    const defaultProjectType = detailProjectType.textContent.trim();
    const detailPeriod = page.querySelector(".portfolio_detail_period");

    const detailDescription = page.querySelector(".portfolio_detail_description");

    const detailRole = page.querySelector(".portfolio_detail_role");

    const detailRoleHeading = page.querySelector(".portfolio_detail_role_heading");

    const detailTools = page.querySelector(".portfolio_detail_tools");

    const detailSiteLink = page.querySelector(".portfolio_detail_site_link");

    const detailPlanButton = page.querySelector(".portfolio_detail_plan_button");

    const detailActions = page.querySelector(".portfolio_detail_actions");

    const detailPreviousWork = page.querySelector(".portfolio_detail_previous_work");

    const detailNextWork = page.querySelector(".portfolio_detail_next_work");

    const detailClose = page.querySelector(".portfolio_detail_close");

    const detailNext = page.querySelector(".portfolio_detail_next");

    const detailPreviousImage = page.querySelector(".portfolio_detail_previous_image");

    /* ========================================
     PLAN PAGE ELEMENTS
  ======================================== */

    const planOverlay = page.querySelector(".portfolio_plan_overlay");

    const planTitle = page.querySelector(".portfolio_plan_title");

    const planThumbnails = page.querySelector(".portfolio_plan_thumbnails");

    const planPreview = page.querySelector(".portfolio_plan_preview_image");

    const planPreviewPlaceholder = page.querySelector(".portfolio_plan_preview_placeholder");

    const planSiteLink = page.querySelector(".portfolio_plan_site_link");

    const planClose = page.querySelector(".portfolio_plan_close");

    /* ========================================
     02. IMAGE PATH
  ======================================== */

    const imagePath = {
        folder: "img/portfolio/folder.png",

        folderSmall: "img/portfolio/folder_small.png",

        desktop: "img/portfolio/desktop.png",

        home: "img/portfolio/home.png",
    };

    /* ========================================
     03. FOLDER NAMES
  ======================================== */

    const folderNames = {
        desktop: "Desktop",

        web: "Web Site",

        graphic: "Banner & Poster",

        detail: "Detail Page Design",

        video: "Video",
    };

    const folderKeys = ["web", "graphic", "detail", "video"];

    /* ========================================
     04. PLAN IMAGE GENERATOR

     이미지 파일명은 01.webp ~ 29.webp

     C.P. COMPANY:
     img/portfolio/plans/cp-company/

     Personal Portfolio:
     img/portfolio/plans/personal-portfolio/

     실제 폴더명이 다르면 이 부분만 수정
  ======================================== */

    function makePlanImages(folderName, total = 29) {
        const availablePages = Array.from({ length: total }, (_, index) => index + 1);

        return availablePages.slice(0, total).map((pageNumber) => {
            const number = String(pageNumber).padStart(2, "0");

            return `img/portfolio/webdesign/${number}.jpg`;
        });
    }

    /* ========================================
     05. PROJECT DATA

     작업물 수정은 이곳에서 진행

     name         : 작업물 이름
     thumbnail    : Finder 썸네일
     image        : 기본 상세 이미지
     detailImages : 상세 이미지 슬라이드
     intro        : 프로젝트 소개
     role         : 담당 역할
     tools        : 사용 프로그램 아이콘
     period       : 제작 기간
     siteLink     : 실제 사이트 주소
     planImages   : 기획안 이미지
  ======================================== */

    const projects = {
        /* ========================================
       WEB DESIGN
    ======================================== */

        web: [
            /* ------------------------------------
         C.P. COMPANY
      ------------------------------------ */

            {
                name: "C.P. COMPANY",
                thumbnailName: "c.p.company site.html",

                thumbnail: "img/portfolio/webdesign/c_p.jpg",

                image: "",

                /* 상세 팝업 왼쪽 이미지 3장 */
                detailImages: [
                    "img/portfolio/webdesign/c_p_img_01.png",
                    "img/portfolio/webdesign/c_p_img_02.png",
                    "img/portfolio/webdesign/c_p_img_03.png",
                ],
                detailImageFit: "contain",

                /* 프로젝트 소개 */
                intro: "**2인 팀 프로젝트로 진행**한 C.P. COMPANY 브랜드 아카이브 웹사이트입니다.<br>**브랜드 분석부터 기획, 디자인, 웹 구현까지 전 제작 과정에 참여**했으며, 팀원과의 지속적인 의견 공유를 통해 일관된 디자인 콘셉트와 사용자 경험을 구현했습니다.<br> 특히 **기획안 전체를 직접 제작**하며 프로젝트의 방향성과 콘텐츠 구성, 디자인 전략을 체계적으로 구체화했습니다.",

                /* 담당 역할 */
                role: "공동 기획 · 페이지별 디자인 · 웹사이트 제작",

                /* 사용 프로그램
           About 페이지에서 사용한 아이콘 재사용 */

                tools: [
                    {
                        name: "VS Code",
                        src: "./img/about/vscode.png",
                    },

                    {
                        name: "Premiere Pro",
                        src: "./img/about/pr.png",
                    },

                    {
                        name: "Figma",
                        src: "./img/about/figma.png",
                    },
                ],

                /* 제작 기간 */
                projectType: "Team Brand Archive Website",
                period: "2026.11.02 – 2026.11.27",

                /* 실제 사이트 주소 입력 */
                siteLink: "https://fkaldus12.github.io/c.p-company/",

                /* 기획안 29장 */
                planImages: makePlanImages("cp-company", 29),

                planTitle: "C.P COMPANY 기획안",
            },
        ],

        /* ========================================
       GRAPHIC DESIGN
    ======================================== */

        graphic: [
            {
                name: "MUSINSA BLACK FRIDAY",
                thumbnailName: "Banner02.jpg",

                thumbnail: "img/portfolio/graphic/banner03_mockup_001.webp",

                detailTitle: "무신'사랑해' 할인 배너",
                detailImages: [
                    "img/portfolio/graphic/banner03_mockup_001.webp",
                    "img/portfolio/graphic/banner03_mockup_02.webp",
                ],
                intro: "할인 혜택을 효과적으로 전달하기 위해 **영수증을 모티브로 제작한 배너입니다.**<br> 실제 결제 내역과 유사한 레이아웃으로 할인 체감도를 높이고, 무신사 행택 문구와 붉은색을 활용해 혜택이 눈에 띄도록 표현했습니다.",
                role: "영수증 모티브 · 타이포그래피 · 컬러 대비",
                period: "개인 프로젝트 · 프로모션 배너 디자인\n제작 기간 : 2일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },

            {
                name: "MUSINSA DAILY SALE",
                thumbnailName: "Banner03.jpg",

                thumbnail: "img/portfolio/graphic/banner02_mockup_01.webp",

                detailTitle: "MUSINSA 특가 이벤트 배너",
                detailImages: [
                    "img/portfolio/graphic/banner02_mockup_01.webp",

                    "img/portfolio/graphic/banner02_mockup_03.webp",
                ],
                intro: "매일 달라지는 할인 상품을 조금 더 재미있게 보여주고 싶어 **뜯어가는 전단지 디자인을 활용했습니다.** 요일마다 다른 상품을 배치해 어떤 상품이 할인되는지 한눈에 확인할 수 있도록 제작했습니다.",
                role: "페이퍼 텍스처 · 직관적인 정보 전달 · 콜라주",
                period: "개인 프로젝트 · 프로모션 배너 디자인\n제작 기간 : 2일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },

            {
                name: "MUSINSA DAILY SALE POSTER",
                thumbnailName: "Poster.jpg",

                thumbnail: "img/portfolio/graphic/poster_02.webp",

                detailTitle: "플리마켓 포스터",
                detailImages: [
                    "img/portfolio/graphic/poster_02.webp",
                    "img/portfolio/graphic/Poster_03.webp",
                ],
                intro: "**장바구니를 메인 오브제로 활용해 플리마켓의 분위기를 직관적으로 표현했습니다.**<br> 다양한 패션 아이템을 콜라주 형태로 배치하고, 큼지막한 타이포그래피와 선명한 색상 대비를 더해 자유롭고 활기찬 느낌을 담았습니다.",
                role: "오브제 콜라주 · 빅 타이포그래피 · 컬러 대비 · 플리마켓",
                period: "개인 프로젝트 · 프로모션 포스터 디자인\n제작 기간 : 2일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },

            {
                name: "MUSINSA WEEK",
                thumbnailName: "Banner01.jpg",

                thumbnail: "img/portfolio/graphic/banner_mockup_01.webp",

                detailTitle: "MUSINSA WEEK 행사 배너",
                detailImages: [
                    "img/portfolio/graphic/banner_mockup_03.webp",
                    "img/portfolio/graphic/banner_mockup_04.webp",
                ],
                intro: "다양한 패션과 뷰티 상품을 하나의 패키지에 담아 보여주면 재미있겠다는 생각에서 <br>시작한 디자인입니다. **장난감 패키지처럼 상품을 배치**하고 강렬한 오렌지 컬러를<br> 사용해 세일 행사의 활기찬 분위기를 표현했습니다.",
                role: "패키지 디자인 · 장난감 · 비비드 컬러 · 트렌디",
                period: "개인 프로젝트 · 프로모션 배너 디자인\n제작 기간 : 2일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },
        ].sort((a, b) => Number(b.name === "MUSINSA WEEK") - Number(a.name === "MUSINSA WEEK")),

        /* ========================================
       DETAIL PAGE
    ======================================== */

        detail: [
            {
                name: "Detail Page 01.jpg",

                thumbnail: "img/portfolio/detail/smile_site.webp",

                detailTitle: "웃는 남자 이벤트 페이지",
                detailImages: ["img/portfolio/detail/page_001.jpg"],
                intro: "영화 속 사라진 그윈플렌의 포스터를 찾는다는 설정을 활용한 **CGV 참여형 이벤트 페이지입니다.**\n관객이 영화의 이야기를 따라가듯 이벤트에 참여하고, 자연스럽게 경품과 상영관 정보를 확인할 수 있도록 구성했습니다.",
                role: "영화의 어둡고 미스터리한 분위기를 전달하기 위해 블랙을 중심으로 찢어진 종이 질감과 붉은색 포인트를 활용했습니다.\n**단서를 찾아가는 듯한 시각적 연출과 이미지 배치로 영화의 몰입감을 이벤트 페이지까지 확장했습니다.**",
                period: "개인 프로젝트 · 상세페이지 디자인\n제작 기간 : 3일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },

            {
                name: "Detail Page 02.jpg",

                thumbnail: "img/portfolio/detail/matin_site.webp",

                detailTitle: "MATIN KIM 할인 이벤트 페이지",
                detailImages: ["img/portfolio/detail/page_002.jpg"],
                intro: "**마뗑킴의 최대 80% 할인 프로모션을 소개하는 온라인 이벤트 페이지입니다.**\nMD 추천 상품부터 인기 상품, 구매 금액별 사은품까지 단계적으로 배치해 할인 상품과 구매 혜택을 한눈에 확인할 수 있도록 구성했습니다.",
                role: "**브랜드 특유의 미니멀한 분위기를 유지하기 위해 차콜과 베이지를 기본 색상으로 활용했습니다.**\n상품은 그리드 형태로 정돈해 쇼핑의 편의성을 높이고, 구매 이벤트 영역에는 강렬한 레드 컬러를 적용해 주요 혜택을 강조했습니다.",
                period: "개인 프로젝트 · 상세페이지 디자인\n제작 기간 : 1일",
                tools: [{ name: "Photoshop", src: "./img/about/ps.png" }],
            },
        ],

        /* ========================================
       VIDEO
    ======================================== */

        video: [
            {
                name: "After Effects.mp4",

                thumbnail: "img/portfolio/video/video_jennie.png",
                videoTitle: "Motion_Graphic.mp4",
                videoSrc: "img/portfolio/video/video_jennie01.mp4",
                previewTime: 20,
                intro: "제니의 ‘LIKE JENNIE’ 뮤직비디오를 활용해 음악의 강렬한 분위기를\n**타이포그래피로 표현한 모션그래픽 작업.**",
                direction:
                    "뮤직비디오의 장면과 리듬에 맞춰 텍스트의 크기와 움직임에 변화를 주고,\n**강한 대비와 콜라주 구성을 활용해 역동적인** 분위기를 연출하고자 했습니다.",
                role: "개인 프로젝트 · 영상 소스 편집 · 타이포그래피 디자인 · 모션그래픽 제작",
                tools: [{ name: "After Effects", src: "./img/about/ae.png" }],
            },

            {
                name: "Premiere Pro.mp4",

                thumbnail: "img/portfolio/video/video_women.png",
                videoTitle: "Shorts.mp4",
                videoSrc: "img/portfolio/video/video_women01.mp4",
                previewTime: 0.6,
                intro: "파르티멘토 우먼의 **클리어런스 세일을 알리기 위해 제작한 숏폼 프로모션 영상.**\n브랜드와 할인 정보를 짧은 영상 안에 담아 전달하는 데 중점을 둠.",
                direction:
                    "브랜드 이미지와 상품 컷을 중심으로 화면을 구성하고, 세일 문구와 상품 이미지를\n순차적으로 보여주어 **짧은 시간 안에 핵심 정보가 전달되도록 편집.**",
                role: "개인 프로젝트 · 콘텐츠 구성 · 이미지 편집 · 영상 디자인 및 편집",
                tools: [{ name: "Premiere Pro", src: "./img/about/pr.png" }],
            },
        ],
    };

    /* ========================================
     06. CURRENT STATE
  ======================================== */

    let currentFolder = "desktop";

    let currentView = "grid";

    const folderOrder = ["desktop", ...folderKeys];

    /* 마지막으로 클릭한 작업물 */
    let lastDetailTrigger = null;

    /* 현재 열린 프로젝트 */
    let currentDetailProject = null;

    /* 상세 이미지 순서 */
    let currentDetailImageIndex = 0;

    /* 기획안 진입 경로 */
    let planReturnToDetail = false;

    let videoTransitionTimer = null;

    /* ========================================
     07. IMAGE ERROR
  ======================================== */

    page.querySelectorAll("img").forEach((img) => {
        if (
            img.classList.contains("portfolio_detail_image") ||
            img.classList.contains("portfolio_plan_preview_image")
        ) {
            return;
        }

        img.addEventListener("error", () => {
            img.style.visibility = "hidden";
        });
    });

    /* ========================================
     08. HOME SPARK INTERACTION

     기능이 없는 아이콘 클릭 효과
  ======================================== */

    function createHomeSpark(event, target) {
        if (!sparks) return;

        const spark = document.createElement("span");

        spark.className = "home_spark";

        spark.setAttribute("aria-hidden", "true");

        const targetRect = target.getBoundingClientRect();

        const sparksRect = sparks.getBoundingClientRect();

        const isKeyboard = event.type === "keydown" || event.detail === 0;

        const x = isKeyboard ? targetRect.left + targetRect.width / 2 : event.clientX;

        const y = isKeyboard ? targetRect.top + targetRect.height / 2 : event.clientY;

        spark.style.left = `${x - sparksRect.left}px`;

        spark.style.top = `${y - sparksRect.top}px`;

        /* 선 모양 설정 */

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

        setTimeout(() => {
            spark.remove();
        }, 550);
    }

    /* ========================================
     09. INACTIVE ICONS

     기능이 없는 아이콘들
  ======================================== */

    const inactiveIcons = [
        ".icon_view",

        ".icon_view_arrow",

        ".icon_share",

        ".icon_tag",

        ".icon_more",

        ".icon_more_arrow",

        ".portfolio_window_yellow",

        ".portfolio_window_green",
    ];

    const inactiveControls = new Set();

    page.querySelectorAll(inactiveIcons.join(", ")).forEach((icon) => {
        const control = icon.closest(".portfolio_inactive_control") || icon;

        inactiveControls.add(control);
    });

    inactiveControls.forEach((control) => {
        control.style.cursor = "default";

        control.setAttribute("aria-disabled", "true");

        if (control.tagName !== "BUTTON") {
            control.setAttribute("role", "button");

            control.setAttribute("tabindex", "0");
        }

        control.addEventListener("click", (event) => {
            event.preventDefault();

            createHomeSpark(event, control);
        });

        if (control.tagName !== "BUTTON") {
            control.addEventListener("keydown", (event) => {
                if (event.key !== "Enter" && event.key !== " ") {
                    return;
                }

                event.preventDefault();

                createHomeSpark(event, control);
            });
        }
    });

    /* ========================================
     10. GET CURRENT ITEMS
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
     11. FOLDER FALLBACK
  ======================================== */

    function createFolderFallback() {
        const fallback = document.createElement("span");

        fallback.className = "portfolio_folder_fallback";

        fallback.setAttribute("aria-hidden", "true");

        return fallback;
    }

    /* ========================================
     12. FILE FALLBACK
  ======================================== */

    function createFileFallback() {
        const fallback = document.createElement("span");

        fallback.className = "portfolio_file_fallback";

        fallback.textContent = "▤";

        fallback.setAttribute("aria-hidden", "true");

        return fallback;
    }

    /* ========================================
     13. RENDER ITEMS
  ======================================== */

    function renderItems() {
        /* 현재 카테고리 저장 */
        items.dataset.category = currentFolder;
        items.parentElement.classList.toggle("is-graphic", currentFolder === "graphic");

        items.replaceChildren();

        const keyword = searchInput.value.trim().toLowerCase();

        const currentItems = getCurrentItems().filter((item) =>
            [item.name, item.thumbnailName].some((label) => label?.toLowerCase().includes(keyword)),
        );
        items.classList.toggle(
            "has-single-item",
            currentFolder === "web" && currentItems.length === 1,
        );

        currentItems.forEach((item) => {
            const button = document.createElement("button");

            button.type = "button";

            button.className = "portfolio_item";

            /* 이미지 영역 */
            const imageBox = document.createElement("span");

            imageBox.className = "portfolio_item_image";

            /* 이름 */
            const name = document.createElement("span");

            name.className = "portfolio_item_name";

            name.textContent = item.thumbnailName ?? item.name;

            /* 이미지 경로 */
            const imageSrc =
                item.type === "folder" ? imagePath.folder : item.thumbnail || item.image;

            function showFallback() {
                imageBox.replaceChildren(
                    item.type === "folder" ? createFolderFallback() : createFileFallback(),
                );
            }

            if (imageSrc) {
                const image = document.createElement("img");

                image.alt = "";

                image.addEventListener("error", showFallback, { once: true });

                imageBox.appendChild(image);

                image.src = imageSrc;
            } else {
                showFallback();
            }

            button.append(imageBox, name);

            /* ========================================
         ITEM CLICK
      ======================================== */

            button.addEventListener("click", (event) => {
                // 파일/폴더 선택은 Finder 안에서 처리하고 Portfolio 바깥 클릭 닫기에 전파하지 않음
                event.stopPropagation();

                /* 폴더 선택 */
                if (item.type === "folder") {
                    goToFolder(item.key);

                    return;
                }

                /* 마지막 클릭 위치 기억 */
                lastDetailTrigger = button;

                /* Personal Portfolio는 기획안으로 바로 이동 */
                if (item.openPlanDirectly) {
                    openPlanDirectly(item);

                    return;
                }

                /* 일반 작업물 상세 팝업 */
                openDetail(item);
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
     14. RENDER PATH
  ======================================== */

    function renderPath() {
        path.replaceChildren();

        function addPath(iconSrc, label, callback) {
            const button = document.createElement("button");

            button.type = "button";

            const image = document.createElement("img");

            image.alt = "";

            image.addEventListener("error", () => {
                image.style.visibility = "hidden";
            });

            image.src = iconSrc;

            const text = document.createElement("span");

            text.textContent = label;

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

        /* Home */
        addPath(imagePath.home, "Home", () => goToFolder("desktop"));

        addArrow();

        /* Desktop */
        addPath(imagePath.desktop, "Desktop", () => goToFolder("desktop"));

        /* 현재 폴더 */
        if (currentFolder !== "desktop") {
            addArrow();

            addPath(imagePath.folderSmall, folderNames[currentFolder], () =>
                goToFolder(currentFolder),
            );
        }
    }

    /* ========================================
     15. PREVIOUS / NEXT STATE
  ======================================== */

    function updateFolderButtons() {
        const index = folderOrder.indexOf(currentFolder);
        prev.disabled = index === 0;
        next.disabled = index === folderOrder.length - 1;
        prev.setAttribute("aria-disabled", String(prev.disabled));
        next.setAttribute("aria-disabled", String(next.disabled));
    }

    /* ========================================
     16. GO TO FOLDER
  ======================================== */

    function goToFolder(folder) {
        if (!folderOrder.includes(folder)) return;
        currentFolder = folder;

        /* 검색 초기화 */
        searchInput.value = "";

        searchArea.hidden = true;

        /* 제목 변경 */
        title.textContent = folderNames[folder];

        /* 사이드바 선택 상태 */
        page.querySelectorAll(".portfolio_category[data-folder]").forEach((button) => {
            button.classList.toggle("is_active", button.dataset.folder === folder);
        });

        /* 목록 갱신 */
        renderItems();

        renderPath();

        /* 스크롤 초기화 */
        page.querySelector(".portfolio_content").scrollTop = 0;

        /* 이전 / 다음 버튼 */
        updateFolderButtons();
    }

    /* ========================================
     17. EXTERNAL LINK
  ======================================== */

    function setExternalLink(element, url) {
        if (!element) return;

        element.hidden = false;

        element.href = url || "#";

        element.dataset.linkReady = url ? "true" : "false";

        element.classList.toggle("is-disabled", !url);

        element.setAttribute("aria-disabled", String(!url));
    }

    /* ========================================
     18. RENDER TOOLS
  ======================================== */

    function renderTools(project) {
        if (!detailTools) return;

        detailTools.replaceChildren();

        const tools = project.tools || [];

        tools.forEach((tool) => {
            const image = document.createElement("img");

            image.src = tool.src;

            image.alt = tool.name;

            image.title = tool.name;

            image.addEventListener(
                "error",
                () => {
                    image.style.display = "none";
                },
                { once: true },
            );

            detailTools.appendChild(image);
        });
    }

    /* ========================================
     19. DETAIL IMAGE
  ======================================== */

    function setDetailImage(src, name) {
        detailImage.hidden = !src;

        detailPlaceholder.hidden = !!src;

        detailImage.alt = name || "";

        detailImage.style.visibility = "visible";

        detailImage.onerror = () => {
            detailImage.hidden = true;

            detailPlaceholder.hidden = false;
        };

        if (src) {
            detailImage.src = src;
        } else {
            detailImage.removeAttribute("src");
        }
    }

    /* ========================================
     20. DETAIL IMAGE SLIDER
  ======================================== */

    function updateDetailImage() {
        if (!currentDetailProject) return;

        const images =
            currentDetailProject.category === "detail"
                ? [currentDetailProject.thumbnail].filter(Boolean)
                : currentDetailProject.detailImages || [];

        detailNext.hidden = images.length < 2;
        detailPreviousImage.hidden = images.length < 2;
        imageCount.hidden = currentDetailProject.category !== "graphic" || !images.length;

        /* 이미지가 없는 경우 */
        if (images.length === 0) {
            setDetailImage(currentDetailProject.image || "", currentDetailProject.name);

            return;
        }

        currentDetailImageIndex = currentDetailImageIndex % images.length;
        if (!imageCount.hidden) {
            imageCount.textContent = `${currentDetailImageIndex + 1} / ${images.length}`;
        }

        setDetailImage(images[currentDetailImageIndex], currentDetailProject.name);
    }

    /* ========================================
     21. DETAIL OPEN
  ======================================== */

    // 포트폴리오 공통 강조: **강조할 문구**를 여러 번 사용할 수 있습니다.
    function renderProjectText(element, text) {
        const fragment = document.createDocumentFragment();
        const lines = (text ?? "").split(/<br\s*\/?>/i);

        lines.forEach((line, lineIndex) => {
            if (lineIndex > 0) fragment.appendChild(document.createElement("br"));

            const parts = line.split(/\*\*([^*]+?)\*\*/g);
            parts.forEach((part, partIndex) => {
                if (partIndex % 2 === 0) {
                    fragment.appendChild(document.createTextNode(part));
                    return;
                }

                const mark = document.createElement("mark");
                mark.textContent = part;
                fragment.appendChild(mark);
            });
        });

        element.replaceChildren(fragment);
    }

    function openDetail(project) {
        window.clearTimeout(videoTransitionTimer);
        detailImageViewer.hidden = true;
        detailImageViewerImage.hidden = false;
        planImageStack.replaceChildren();
        planImageStack.hidden = true;
        videoPlayButton.disabled = false;
        videoIntro.classList.remove("is-leaving");
        currentDetailProject = project;

        currentDetailImageIndex = 0;

        /* 제목 */
        renderProjectText(detailTitle, project.detailTitle || project.name);
        const detailPageIndex =
            project.category === "detail"
                ? projects.detail.findIndex((item) => item.name === project.name) + 1
                : 0;
        const isVideoProject = project.category === "video";
        detailFileName.textContent = detailPageIndex
            ? `Detail_0${detailPageIndex}.jpg`
            : isVideoProject
              ? project.videoTitle
              : (project.thumbnailName ?? project.name);
        detailFileName.hidden = !detailFileName.textContent;
        detailWindow.classList.toggle("is-video", isVideoProject);
        detailOverlay.classList.remove("is-video-playing");
        detailContent.hidden = isVideoProject;
        videoIntro.hidden = !isVideoProject;
        videoPlayback.hidden = !isVideoProject;
        videoElement.pause();
        videoElement.onloadedmetadata = null;
        videoElement.removeAttribute("src");
        videoElement.load();

        if (isVideoProject) {
            videoElement.controls = false;
            videoElement.onloadedmetadata = () => {
                videoElement.currentTime = project.previewTime ?? 0;
            };
            videoElement.src = project.videoSrc;
            renderProjectText(videoIntroText, project.intro);
            renderProjectText(videoDirection, project.direction);
            renderProjectText(videoRole, project.role);
            videoTools.replaceChildren();
            (project.tools || []).forEach((tool) => {
                const image = document.createElement("img");
                image.src = tool.src;
                image.alt = tool.name;
                videoTools.appendChild(image);
            });
        }

        /* 제작 기간 */
        renderProjectText(detailProjectType, project.projectType ?? defaultProjectType);
        renderProjectText(detailPeriod, project.period);

        /* 프로젝트 소개 */
        renderProjectText(
            detailDescription,
            isVideoProject ? "" : project.intro || project.description,
        );

        /* 담당 역할 */
        renderProjectText(detailRole, project.role);
        detailRoleHeading.textContent =
            project.category === "graphic"
                ? "Design Keyword"
                : project.category === "detail"
                  ? "DESIGN CONCEPT"
                  : "My Role";

        /* 사용 프로그램 */
        renderTools(project);

        /* 왼쪽 이미지 */
        updateDetailImage();
        detailScroll.scrollTop = 0;

        /* 사이트 바로가기 */
        setExternalLink(detailSiteLink, project.siteLink || project.link || "");

        /* 기획안 버튼 */
        detailPlanButton.hidden = !project.planImages || project.planImages.length === 0;

        const isGraphicProject = project.category === "graphic";
        const isDetailPageProject = project.category === "detail";
        detailInfo.classList.toggle("is-cp-company", project.name === "C.P. COMPANY");
        detailInfo.classList.toggle("is-graphic", isGraphicProject);
        detailInfo.classList.toggle("is-detail-page", isDetailPageProject);
        detailActions.classList.toggle("is-graphic", isGraphicProject);
        detailActions.classList.toggle(
            "is-first-graphic",
            project.thumbnailName?.toLowerCase() === "banner01.jpg",
        );
        detailActions.classList.toggle("is-detail-page", isDetailPageProject);
        detailVisual.classList.remove("is-scrollable");
        detailVisual.classList.toggle("is-detail-page", isDetailPageProject);
        detailVisual.classList.toggle("is-graphic", isGraphicProject);
        detailVisual.classList.toggle("is-contain", project.detailImageFit === "contain");
        detailSiteLink.hidden = isGraphicProject || isDetailPageProject || isVideoProject;
        detailPreviousWork.hidden =
            !isGraphicProject || project.thumbnailName?.toLowerCase() === "banner01.jpg";
        detailNextWork.hidden = !(isGraphicProject || isDetailPageProject);
        detailPlanButton.hidden =
            isGraphicProject || isDetailPageProject || isVideoProject || detailPlanButton.hidden;

        /* 기획안 화면 초기화 */
        planOverlay.hidden = true;

        /* 상세 팝업 열기 */
        detailOverlay.hidden = false;

        /* X 버튼 포커스 */
        detailClose.focus({
            preventScroll: true,
        });
    }

    /* ========================================
     22. DETAIL CLOSE
  ======================================== */

    function closeDetail() {
        window.clearTimeout(videoTransitionTimer);
        detailImageViewer.hidden = true;
        detailImageViewerImage.removeAttribute("src");
        detailImageViewerImage.hidden = false;
        planImageStack.replaceChildren();
        planImageStack.hidden = true;
        page.classList.remove("is-image-viewer-open");
        document.documentElement.classList.remove("is-portfolio-image-viewer-open");
        detailOverlay.classList.remove("is-video-playing");
        videoPlayButton.disabled = false;
        videoElement.pause();
        detailOverlay.hidden = true;

        /* 기존 Finder로 복귀 */
        if (lastDetailTrigger && lastDetailTrigger.isConnected) {
            lastDetailTrigger.focus({
                preventScroll: true,
            });
        }
    }

    /* ========================================
     23. PLAN PREVIEW IMAGE
  ======================================== */

    function setPlanPreview(src) {
        planPreview.hidden = !src;

        planPreviewPlaceholder.hidden = !!src;

        planPreview.style.visibility = "visible";

        planPreview.onerror = () => {
            planPreview.hidden = true;

            planPreviewPlaceholder.hidden = false;
        };

        if (src) {
            planPreview.src = src;
            planPreview.alt = "기획안 페이지 크게 보기";
            planPreview.setAttribute("role", "button");
            planPreview.setAttribute("tabindex", "0");
        } else {
            planPreview.removeAttribute("src");
            planPreview.removeAttribute("role");
            planPreview.removeAttribute("tabindex");
        }
    }

    /* ========================================
     24. PLAN PAGE RENDER

     기획안 썸네일 총 29개
  ======================================== */

    function renderPlan(project) {
        planThumbnails.replaceChildren();

        const images = project.planImages || [];

        /* 제목 */
        planTitle.textContent =
            project.openPlanDirectly && project.thumbnailName
                ? project.thumbnailName
                : project.planTitle || `${project.name} 기획안`;

        /* 사이트 바로가기 */
        setExternalLink(planSiteLink, project.siteLink || project.link || "");

        /* ========================================
       썸네일 29개 생성
    ======================================== */

        images.forEach((src, index) => {
            const button = document.createElement("button");

            button.type = "button";

            button.className = "portfolio_plan_thumbnail";

            /* 첫 번째 썸네일 선택 */
            if (index === 0) {
                button.classList.add("is_active");
            }

            /* 썸네일 이미지 */
            const image = document.createElement("img");

            image.src = src;

            image.alt = `기획안 페이지 ${index + 1}`;

            image.addEventListener(
                "error",
                () => {
                    image.style.visibility = "hidden";
                },
                { once: true },
            );

            button.appendChild(image);

            /* ========================================
         THUMBNAIL CLICK
      ======================================== */

            button.addEventListener("click", () => {
                planThumbnails
                    .querySelectorAll(".portfolio_plan_thumbnail")
                    .forEach((thumbnail) => {
                        thumbnail.classList.remove("is_active");
                    });

                button.classList.add("is_active");

                /* 오른쪽 큰 이미지 변경 */
                setPlanPreview(src);
            });

            planThumbnails.appendChild(button);
        });

        /* 첫 번째 이미지 기본 표시 */
        setPlanPreview(images[0] || "");

        /* 목록 맨 위로 */
        planThumbnails.scrollTop = 0;
    }

    /* ========================================
     25. OPEN PLAN FROM DETAIL

     C.P. COMPANY 상세페이지에서 진입
  ======================================== */

    function openPlan() {
        if (!currentDetailProject) return;

        if (!currentDetailProject.planImages?.length) return;

        const images = currentDetailProject.planImages;
        planImageStack.replaceChildren(
            ...images.map((src, index) => {
                const image = document.createElement("img");
                image.src = src;
                image.alt = `C.P. COMPANY 기획안 ${String(index + 1).padStart(2, "0")}`;
                image.loading = index < 2 ? "eager" : "lazy";
                return image;
            }),
        );
        detailImageViewerImage.hidden = true;
        planImageStack.hidden = false;
        detailImageViewerReturnFocus = detailPlanButton;
        detailImageViewer.hidden = false;
        detailImageViewer.scrollTop = 0;
        detailImageViewerTop.hidden = false;
        detailImageViewer.classList.remove("is-scrolled");
        page.classList.add("is-image-viewer-open");
        document.documentElement.classList.add("is-portfolio-image-viewer-open");
        detailImageViewerClose.focus({ preventScroll: true });
    }

    /* ========================================
     26. OPEN PLAN DIRECTLY

     Personal Portfolio 클릭 시
     상세 팝업 없이 바로 기획안 표시
  ======================================== */

    function openPlanDirectly(project) {
        currentDetailProject = project;

        planReturnToDetail = false;

        /* 기획안 데이터 생성 */
        renderPlan(project);

        /* 상세 팝업 닫기 */
        detailOverlay.hidden = true;

        /* 기획안 표시 */
        planOverlay.hidden = false;

        planClose.focus({
            preventScroll: true,
        });
    }

    /* ========================================
     27. CLOSE PLAN

     C.P. COMPANY:
     상세 팝업으로 복귀

     Personal Portfolio:
     Finder로 복귀
  ======================================== */

    function closePlan() {
        planOverlay.hidden = true;

        if (planReturnToDetail) {
            detailOverlay.hidden = false;

            detailClose.focus({
                preventScroll: true,
            });
        } else {
            detailOverlay.hidden = true;

            if (lastDetailTrigger && lastDetailTrigger.isConnected) {
                lastDetailTrigger.focus({
                    preventScroll: true,
                });
            }
        }
    }

    /* ========================================
     28. SIDEBAR CLICK
  ======================================== */

    page.querySelectorAll(".portfolio_category[data-folder]").forEach((button) => {
        button.addEventListener("click", () => {
            goToFolder(button.dataset.folder);
        });
    });

    /* ========================================
     29. HOME CLICK
  ======================================== */

    page.querySelector(".portfolio_home").addEventListener("click", () => {
        goToFolder("desktop");
    });

    /* ========================================
     30. RED WINDOW BUTTON
  ======================================== */

    function exitPortfolio() {
        const backButton = document.querySelector("[data-portfolio-back]");
        if (backButton) backButton.click();
        else window.location.assign("./index.html");
    }

    page.querySelector(".portfolio_window_close").addEventListener("click", exitPortfolio);

    page.addEventListener("click", (event) => {
        if (
            event.target.closest(
                ".portfolio_finder, .portfolio_detail_window, .portfolio_plan_window, .portfolio_detail_image_viewer",
            )
        )
            return;
        if (!detailOverlay.hidden || !planOverlay.hidden || currentFolder !== "desktop") {
            page.dispatchEvent(new Event("portfolio:desktop"));
            return;
        }
        exitPortfolio();
    });

    /* ========================================
     31. PREVIOUS
  ======================================== */

    prev.addEventListener("click", () => {
        goToFolder(folderOrder[folderOrder.indexOf(currentFolder) - 1]);
    });

    next.addEventListener("click", () => {
        goToFolder(folderOrder[folderOrder.indexOf(currentFolder) + 1]);
    });

    /* ========================================
     33. GRID / LIST
  ======================================== */

    viewButton.setAttribute("aria-pressed", "false");

    viewButton.addEventListener("click", () => {
        currentView = currentView === "grid" ? "list" : "grid";

        items.classList.toggle("is_list", currentView === "list");
        viewButton.querySelector(".icon_grid img").src =
            currentView === "list" ? "img/portfolio/icon_list.svg" : "img/portfolio/icon_grid.png";

        viewButton.setAttribute("aria-pressed", String(currentView === "list"));
    });

    /* ========================================
     34. SEARCH BUTTON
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
     35. SEARCH INPUT
  ======================================== */

    searchInput.addEventListener("input", () => {
        renderItems();
    });

    /* ========================================
     36. FOLDER SIZE RANGE

     80px ~ 150px
  ======================================== */

    function updateFolderSize() {
        const folderSize = Number(sizeRange.value);

        finder.style.setProperty("--folder-width", `${folderSize}px`);

        sizeRange.setAttribute("aria-valuenow", String(folderSize));
    }

    sizeRange.addEventListener("input", updateFolderSize);

    updateFolderSize();

    /* ========================================
     37. DETAIL IMAGE NEXT
  ======================================== */

    detailNext.addEventListener("click", () => {
        const images = currentDetailProject?.detailImages || [];

        if (images.length < 2) return;

        currentDetailImageIndex = (currentDetailImageIndex + 1) % images.length;

        updateDetailImage();
    });

    detailPreviousImage.addEventListener("click", () => {
        const images = currentDetailProject?.detailImages || [];

        if (images.length < 2) return;

        currentDetailImageIndex = (currentDetailImageIndex - 1 + images.length) % images.length;

        updateDetailImage();
    });

    /* ========================================
     38. DETAIL PLAN BUTTON
  ======================================== */

    detailPlanButton.addEventListener("click", openPlan);

    function movePortfolioProject(direction) {
        const category = currentDetailProject?.category;
        if (category !== "graphic" && category !== "detail" && category !== "video") return;

        const categoryProjects = projects[category];
        const currentIndex = categoryProjects.findIndex(
            (project) => project.name === currentDetailProject.name,
        );
        if (currentIndex < 0 || categoryProjects.length < 2) return;

        const nextIndex =
            (currentIndex + direction + categoryProjects.length) % categoryProjects.length;
        const nextProject = {
            ...categoryProjects[nextIndex],
            type: "project",
            category,
        };
        lastDetailTrigger = null;

        detailOverlay.classList.remove("is-switching");
        void detailOverlay.offsetWidth;
        detailOverlay.classList.add("is-switching");

        openDetail(nextProject);
    }

    detailPreviousWork.addEventListener("click", () => movePortfolioProject(-1));
    detailNextWork.addEventListener("click", () => movePortfolioProject(1));

    videoPlayButton.addEventListener("click", () => {
        if (!currentDetailProject?.videoSrc) return;
        if (videoPlayButton.disabled) return;

        videoPlayButton.disabled = true;
        detailOverlay.classList.add("is-video-playing");
        videoIntro.classList.add("is-leaving");
        videoElement.onloadedmetadata = null;
        videoElement.currentTime = 0;
        videoElement.controls = true;
        videoElement.play().catch(() => {});

        videoTransitionTimer = window.setTimeout(() => {
            videoIntro.hidden = true;
            videoIntro.classList.remove("is-leaving");
            videoPlayButton.disabled = false;
        }, 280);
    });

    /* ========================================
     39. DETAIL CLOSE X
  ======================================== */

    /* ========================================
   39. DETAIL CLOSE X
======================================== */

    detailClose.addEventListener("click", closeDetail);

    detailImageZoomButton.addEventListener("click", () => {
        if (currentDetailProject?.category !== "detail") return;

        const image = currentDetailProject.detailImages?.[0];
        if (!image) return;

        detailImageViewerReturnFocus = detailImageZoomButton;
        detailImageViewerImage.src = image;
        detailImageViewerImage.alt = currentDetailProject.detailTitle || currentDetailProject.name;
        detailImageViewer.hidden = false;
        detailImageViewer.scrollTop = 0;
        detailImageViewerTop.hidden = false;
        detailImageViewer.classList.remove("is-scrolled");
        page.classList.add("is-image-viewer-open");
        document.documentElement.classList.add("is-portfolio-image-viewer-open");
        detailImageViewerClose.focus({ preventScroll: true });
    });
    function closeDetailImageViewer() {
        // 이미지 확대 창만 닫기
        detailImageViewer.hidden = true;

        // 이미지 초기화
        detailImageViewerImage.removeAttribute("src");
        detailImageViewerImage.hidden = false;
        planImageStack.replaceChildren();
        planImageStack.hidden = true;

        // 확대 창 활성화 상태 해제
        page.classList.remove("is-image-viewer-open");

        document.documentElement.classList.remove("is-portfolio-image-viewer-open");

        // 기존 상세페이지의 확대 버튼으로 포커스 복귀
        detailImageViewerReturnFocus?.focus({
            preventScroll: true,
        });
    }

    function openPlanImageViewer() {
        const src = planPreview.getAttribute("src");
        if (!src || planPreview.hidden) return;

        detailImageViewerReturnFocus = planPreview;
        detailImageViewerImage.src = src;
        detailImageViewerImage.alt = planPreview.alt || "기획안 이미지";
        detailImageViewer.hidden = false;
        detailImageViewer.scrollTop = 0;
        detailImageViewerTop.hidden = true;
        detailImageViewer.classList.remove("is-scrolled");
        page.classList.add("is-image-viewer-open");
        document.documentElement.classList.add("is-portfolio-image-viewer-open");
        detailImageViewerClose.focus({ preventScroll: true });
    }

    planPreview.addEventListener("click", openPlanImageViewer);

    detailImageViewerTop.addEventListener("click", () => {
        detailImageViewerClose.focus({ preventScroll: true });
        detailImageViewer.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    });
    planPreview.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPlanImageViewer();
        }
    });

    // X 버튼 클릭
    detailImageViewerClose.addEventListener("click", (event) => {
        event.stopPropagation();
        closeDetailImageViewer();
    });

    // 이미지 바깥 영역 클릭
    detailImageViewer.addEventListener("click", (event) => {
        if (event.target !== detailImageViewer) {
            return;
        }

        event.stopPropagation();

        closeDetailImageViewer();
    });
    detailImageViewer.addEventListener("scroll", () => {
        detailImageViewer.classList.toggle("is-scrolled", detailImageViewer.scrollTop > 0);
    });
    detailImageViewer.addEventListener(
        "wheel",
        (event) => {
            event.preventDefault();
            detailImageViewer.scrollTop += event.deltaY;
        },
        { passive: false },
    );

    detailOverlay.addEventListener("click", (event) => {
        // 상세 팝업 내부 클릭은 무시
        if (detailWindow.contains(event.target)) {
            return;
        }

        // 상위 클릭 이벤트로 전달 방지
        event.stopPropagation();

        // 상세 팝업만 닫기
        closeDetail();
    });

    /* ========================================
     40. PLAN CLOSE X
  ======================================== */

    planClose.addEventListener("click", closePlan);

    /* ========================================
     42. EXTERNAL LINK

     주소가 없으면 이동 방지
  ======================================== */

    [detailSiteLink, planSiteLink].forEach((link) => {
        link.addEventListener("click", (event) => {
            if (link.dataset.linkReady !== "true") {
                event.preventDefault();
            }
        });
    });

    /* ========================================
     43. ESC KEY

     Plan → Detail → Search 순서로 닫기
  ======================================== */

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || page.hidden) return;
        if (!detailImageViewer.hidden) {
            closeDetailImageViewer();
            return;
        }
        if (!planOverlay.hidden || !detailOverlay.hidden || !searchArea.hidden)
            event.preventDefault();

        /* 기획안 */
        if (!planOverlay.hidden) {
            closePlan();

            return;
        }

        /* 상세 팝업 */
        if (!detailOverlay.hidden) {
            closeDetail();

            return;
        }

        /* 검색창 */
        if (!searchArea.hidden) {
            searchArea.hidden = true;

            searchInput.value = "";

            renderItems();
        }
    });

    /* ========================================
     44. INITIALIZE
  ======================================== */

    page.addEventListener("portfolio:desktop", () => {
        lastDetailTrigger = null;
        planReturnToDetail = false;
        planOverlay.hidden = true;
        closeDetail();
        currentDetailProject = null;
        currentView = "grid";
        items.classList.remove("is_list");
        viewButton.querySelector(".icon_grid img").src = "img/portfolio/icon_grid.png";
        viewButton.setAttribute("aria-pressed", "false");
        goToFolder("desktop");
    });

    goToFolder("desktop");
});
