/* ========================================
    CONTACT
======================================== */

(() => {
  /* ========================================
        01. ELEMENT
    ======================================== */

  const contact = document.querySelector("#contact");

  if (!contact) return;

  /* 메인페이지 핸드폰 */
  const homePhone = document.querySelector('#home [data-item="phone"]');

  /* 헤더 Contact 버튼 */
  const contactButton = document.querySelector("[data-contact-open]");

  /* 헤더 Back 버튼 */
  const backButton = document.querySelector("[data-note-back]");

  /* Contact 핸드폰 OFF / ON */
  const phoneOff = contact.querySelector(".contact_phone_off");

  const phoneOn = contact.querySelector(".contact_phone_on");

  /* 배경 */
  const backdrop = contact.querySelector(".contact_backdrop");

  /* 폼 관련 요소 */
  const cancelButton = contact.querySelector(".contact_cancel");

  const form = contact.querySelector(".contact_form");

  const phoneArea = contact.querySelector(".contact_phone");

  /* 클릭 효과 */
  const sparks = contact.querySelector(".contact_sparks");

  /* 독립 실행 여부 */
  const isPreview = document.body.classList.contains("contact_preview_body");

  /* 중복 실행 방지 */
  if (contact.dataset.contactReady === "true") return;

  contact.dataset.contactReady = "true";

  /* ========================================
        02. SETTING
    ======================================== */

  /* 핸드폰 이동 시간 */
  const duration = 700;

  /* 화면 ON / OFF 시간 */
  const powerDuration = 180;

  /* 복제 이미지 사라지는 시간 */
  const fadeDuration = 140;

  /* 애니메이션 속도 */
  const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

  /* 현재 상태 */
  let state = "closed";

  /* 스크롤 잠금 상태 */
  let locked = false;

  /* 현재 이동 중인 복제 핸드폰 */
  let activeFlightClone = null;

  /* ========================================
        03. HELPER
    ======================================== */

  /* 지정한 시간만큼 대기 */

  function wait(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  /* 브라우저 화면 갱신 대기 */

  function nextFrame() {
    return new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });
  }

  /* 실제 화면이 렌더링될 수 있도록 두 프레임 대기 */

  async function waitRender() {
    await nextFrame();
    await nextFrame();
  }

  /* ========================================
        04. IMAGE LOADING
    ======================================== */

  /* 핸드폰 이미지 로딩 완료 대기 */

  async function waitImage(image) {
    if (!image) return;

    if (image.decode) {
      await image.decode();
      return;
    }

    if (image.complete && image.naturalWidth > 0) {
      return;
    }

    await new Promise((resolve, reject) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", reject, { once: true });
    });
  }

  /* ========================================
        05. SCROLL LOCK
    ======================================== */

  /* Contact가 열리면 스크롤 정지 */

  function lockScroll() {
    if (locked) return;

    locked = true;

    const root = document.documentElement;
    root.classList.add("note-scroll-locked");

    if (typeof lenis !== "undefined") {
      lenis.stop();
    }
  }

  /* Contact가 닫히면 스크롤 복구 */

  function unlockScroll() {
    if (!locked) return;

    locked = false;

    const root = document.documentElement;
    root.classList.remove("note-scroll-locked");

    if (typeof lenis !== "undefined") {
      lenis.start();
    }
  }

  /* ========================================
        06. IMAGE FRAME
        이미지의 실제 크기와 위치 계산
    ======================================== */

  function getImageFrame(element, extraRotation = 0) {
    const rect = element.getBoundingClientRect();

    const style = getComputedStyle(element);

    /* 변형되기 전 실제 이미지 크기 */

    const width = parseFloat(style.width) || element.offsetWidth;

    const height = parseFloat(style.height) || element.offsetHeight;

    /* 현재 회전 및 확대값 */

    const matrix =
      style.transform === "none"
        ? new DOMMatrix()
        : new DOMMatrix(style.transform);

    const angle = (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;

    const scaleX = Math.hypot(matrix.a, matrix.b);

    const scaleY = Math.hypot(matrix.c, matrix.d);

    /* 이미지 중심 좌표 */

    const centerX = rect.left + rect.width / 2;

    const centerY = rect.top + rect.height / 2;

    return {
      left: `${centerX - width / 2}px`,

      top: `${centerY - height / 2}px`,

      width: `${width}px`,

      height: `${height}px`,

      transform: `
                rotate(${angle + extraRotation}deg)
                scale(${scaleX}, ${scaleY})
            `,
    };
  }

  /* ========================================
        07. PHONE FLIGHT
        메인페이지 ↔ Contact 핸드폰 이동
    ======================================== */

  function fly(from, to, opening) {
    /* 시작 위치 */

    const start = getImageFrame(from, opening ? 0 : 360);

    /* 도착 위치 */

    const end = getImageFrame(to, opening ? 360 : 0);

    /* 복제 핸드폰 생성 */

    const clone = phoneOff.cloneNode(false);

    clone.src = phoneOff.currentSrc || phoneOff.src;

    clone.removeAttribute("id");

    clone.className = "contact_flight";

    clone.setAttribute("aria-hidden", "true");

    clone.draggable = false;

    document.body.appendChild(clone);

    activeFlightClone = clone;

    /* 이동 애니메이션 */

    const animation = clone.animate([start, end], {
      duration: duration,
      easing: easing,
      fill: "forwards",
    });

    /*
            중요:
            애니메이션이 끝나도 복제 이미지를 삭제하지 않는다.

            실제 핸드폰이 화면에 나타나고
            전원 전환까지 완료될 때까지 유지한다.
        */

    return {
      clone,
      finished: animation.finished,
    };
  }

  /* ========================================
        08. FLIGHT FADE OUT
        복제 이미지 부드럽게 제거
    ======================================== */

  async function fadeFlightOut(clone) {
    if (!clone) return;

    /* 실제 이미지 렌더링 대기 */
    await waitRender();

    /* 복제 이미지 서서히 사라지기 */

    const animation = clone.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: fadeDuration,
      easing: "ease",
      fill: "forwards",
    });

    await animation.finished;

    clone.remove();

    if (activeFlightClone === clone) {
      activeFlightClone = null;
    }
  }

  /* ========================================
        09. CLEAR FLIGHT
        남아 있는 복제 이미지 정리
    ======================================== */

  function clearFlights() {
    document.querySelectorAll(".contact_flight").forEach((clone) => {
      clone.remove();
    });

    activeFlightClone = null;
  }

  /* ========================================
        10. RESTORE HOME
        Contact 초기 상태 복구
    ======================================== */

  function restoreHome() {
    /* 메인페이지 핸드폰 다시 표시 */

    homePhone?.classList.remove("contact_source_hidden");

    /* Contact 상태 초기화 */

    contact.classList.remove("is_open", "is_ready", "is_powered");

    contact.hidden = true;

    /* Back 숨기기 */

    if (backButton) {
      backButton.hidden = true;
    }

    /* 복제 이미지 정리 */

    clearFlights();

    /* 헤더 활성화 상태 해제 */

    document.body.classList.remove("contact_is_open");

    /* 스크롤 복구 */

    unlockScroll();

    state = "closed";
  }

  /* ========================================
        11. OPEN CONTACT
        메인페이지 → Contact
    ======================================== */

  async function openContact() {
    /* 이미 열려 있으면 실행하지 않기 */

    if (state !== "closed") return;

    /* 메인 핸드폰이 없으면 실행하지 않기 */

    if (!homePhone) return;

    /* NOTE와 동시 실행 방지 */

    if (document.body.classList.contains("note_is_open")) return;

    state = "opening";

    /* 헤더 활성화 */

    document.body.classList.add("contact_is_open");

    clearFlights();

    try {
      /* ========================================
                IMAGE LOADING
            ======================================== */

      /* 메인페이지 핸드폰 이미지와 동일하게 설정 */

      phoneOff.src = homePhone.currentSrc || homePhone.src;

      /* OFF / ON 이미지 모두 로딩 완료 대기 */

      await Promise.all([waitImage(phoneOff), waitImage(phoneOn)]);

      /* ========================================
                CONTACT DISPLAY
            ======================================== */

      /* Contact 표시 */

      contact.hidden = false;

      /* 스크롤 정지 */

      lockScroll();

      /* 브라우저 렌더링 대기 */

      await waitRender();

      /* 어두운 배경 표시 */

      contact.classList.add("is_open");

      /* Back 표시 */

      if (backButton) {
        backButton.hidden = false;
      }

      /* ========================================
                PHONE FLIGHT
                메인페이지 → 중앙
            ======================================== */

      /* 핸드폰 이동 시작 */

      const flight = fly(homePhone, phoneOff, true);

      /* 원래 메인페이지 핸드폰 숨기기 */

      homePhone.classList.add("contact_source_hidden");

      /* 이동 애니메이션 완료 대기 */
      /* 이동 애니메이션 완료 대기 */

      await flight.finished;

      /* 실제 중앙 핸드폰 표시 */

      contact.classList.add("is_ready");

      /* 실제 핸드폰 렌더링 대기 */

      await waitRender();

      /* 이동에 사용했던 복제 핸드폰 제거 */

      clearFlights();

      /* 핸드폰 액정 켜기 */

      contact.classList.add("is_powered");

      /* 화면 켜짐 애니메이션 완료 대기 */

      await wait(powerDuration);

      /* Contact 열기 완료 */

      state = "open";
    } catch (error) {
      console.error("CONTACT OPEN ERROR:", error);

      restoreHome();
    }
  }

  /* ========================================
        12. CLOSE CONTACT
        Contact → 메인페이지
    ======================================== */

  async function closeContact() {
    if (state !== "open") return;

    /* 독립 실행 페이지라면 메인으로 이동 */

    if (isPreview) {
      window.location.href = "./index.html";
      return;
    }

    state = "closing";

    try {
      /* 입력창 포커스 해제 */

      if (contact.contains(document.activeElement)) {
        document.activeElement.blur();
      }

      /* ========================================
                POWER OFF
            ======================================== */

      /* 화면 먼저 끄기 */

      contact.classList.remove("is_powered");

      await wait(powerDuration);

      await waitRender();

      /* ========================================
                PHONE FLIGHT
                중앙 → 메인페이지
            ======================================== */

      /* 핸드폰 복귀 애니메이션 시작 */

      const flight = fly(phoneOff, homePhone, false);

      /*
                복제 이미지가 생성된 다음
                실제 Contact 핸드폰과 배경 숨기기
            */

      contact.classList.remove("is_ready", "is_open");

      /* 메인페이지 복귀 애니메이션 대기 */

      await flight.finished;

      /* ========================================
                HOME PHONE DISPLAY
            ======================================== */

      /* 메인페이지 핸드폰 다시 표시 */

      homePhone.classList.remove("contact_source_hidden");

      /* 실제 메인 이미지 렌더링 대기 */

      await waitRender();

      /* ========================================
                REMOVE FLIGHT
            ======================================== */

      /* 복제 이미지 부드럽게 제거 */

      await fadeFlightOut(flight.clone);
    } catch (error) {
      console.error("CONTACT CLOSE ERROR:", error);
    } finally {
      /* 모든 상태 초기화 */

      restoreHome();
    }
  }

  /* 열린 Contact에서 다른 헤더 페이지로 이동 */
  document.addEventListener(
    "click",
    (event) => {
      if (state !== "open") return;

      const nextButton = event.target.closest(
        "[data-about-open], [data-portfolio-open], [data-work-open], [data-note-open]",
      );
      if (!nextButton) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      closeContact().then(() => nextButton.click());
    },
    true,
  );

  /* ========================================
        13. SEND CLICK SPARK
        메인페이지와 동일한 반짝임
    ======================================== */

  function createSpark(event, target) {
    if (!sparks) return;

    /* 반짝임 요소 생성 */

    const spark = document.createElement("span");

    spark.classList.add("home_spark");

    /* 클릭한 버튼의 위치 */

    const targetRect = target.getBoundingClientRect();

    const sparksRect = sparks.getBoundingClientRect();

    /* 마우스 클릭 위치 */

    const x =
      event.detail === 0
        ? targetRect.left + targetRect.width / 2
        : event.clientX;

    const y =
      event.detail === 0
        ? targetRect.top + targetRect.height / 2
        : event.clientY;

    /* 전체 화면 기준 위치 */

    spark.style.left = `${x - sparksRect.left}px`;

    spark.style.top = `${y - sparksRect.top}px`;

    /* 메인페이지와 동일한 선 설정 */

    const angles = [8, 57, 106, 154, 201, 249, 302];

    const lengths = [13, 10, 14, 9, 13, 11, 10];

    const radius = [9, 8, 7, 10, 8, 9, 8];

    const tilts = [2, -5, 4, -2, 6, -3, 1];

    /* 반짝임 선 생성 */

    angles.forEach((angle, index) => {
      const line = document.createElement("i");

      line.style.setProperty("--angle", `${angle}deg`);

      line.style.setProperty("--ray-length", `${lengths[index]}px`);

      line.style.setProperty("--ray-radius", `${radius[index]}px`);

      line.style.setProperty("--tilt", `${tilts[index]}deg`);

      spark.appendChild(line);
    });

    /* 화면에 표시 */

    sparks.appendChild(spark);

    /* 애니메이션 종료 후 제거 */

    spark.addEventListener("animationend", () => spark.remove(), {
      once: true,
    });

    /* 비정상 종료 대비 */

    setTimeout(() => {
      spark.remove();
    }, 650);
  }

  /* ========================================
        14. HEADER EVENT
    ======================================== */

  /* Contact 메뉴 클릭 */

  contactButton?.addEventListener("click", (e) => {
    e.preventDefault();

    if (state === "open") closeContact();
    else if (state === "closed") openContact();
  });

  /* Back 클릭 */

  backButton?.addEventListener(
    "click",
    (e) => {
      if (state !== "open") return;

      e.preventDefault();

      /* 다른 Back 이벤트와 충돌 방지 */

      e.stopImmediatePropagation();

      closeContact();
    },
    true,
  );

  /* ========================================
        15. CANCEL / BACKDROP
    ======================================== */

  /* Cancel 클릭 */

  cancelButton?.addEventListener("click", (e) => {
    e.preventDefault();

    closeContact();
  });

  /* 어두운 배경 클릭 */

  backdrop?.addEventListener("click", () => {
    closeContact();
  });

  /* ========================================
        16. PHONE BUTTON EVENT
        Cancel 제외 버튼 클릭 효과
    ======================================== */

  phoneArea?.addEventListener("click", (e) => {
    /* 클릭한 버튼 찾기 */

    const target = e.target.closest("button");

    if (!target) return;

    /* Cancel은 효과 제외 */

    if (target.classList.contains("contact_cancel")) return;

    /* Contact가 완전히 열린 상태에서만 실행 */

    if (state !== "open") return;

    e.preventDefault();

    /* 클릭 위치에 반짝임 표시 */

    createSpark(e, target);
  });

  /* ========================================
        17. FORM SUBMIT
        실제 메일 전송 방지
    ======================================== */

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  /* ========================================
        18. NOTE DUPLICATE PREVENTION
        Contact가 열렸을 때 Note 중복 실행 방지
    ======================================== */

  document.addEventListener(
    "click",
    (e) => {
      if (state !== "closed" && e.target.closest("[data-note-open]")) {
        e.preventDefault();

        e.stopImmediatePropagation();
      }
    },
    true,
  );

  /* ========================================
        19. ESC KEY
        ESC를 누르면 메인으로 복귀
    ======================================== */

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state === "open") {
      closeContact();
    }
  });

  /* ========================================
        20. STANDALONE PREVIEW
        contact.html 단독 실행
    ======================================== */

  if (isPreview) {
    contact.hidden = false;

    contact.classList.add("is_open", "is_ready", "is_powered");

    document.body.classList.add("contact_is_open");

    if (backButton) {
      backButton.hidden = false;
    }

    state = "open";
  }
})();
