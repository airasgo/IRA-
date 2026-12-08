
/* =====================================
   IRA 연구소 / JavaScript
===================================== */

const intro = document.getElementById("intro");
const mainSite = document.getElementById("main-site");
const detailPage = document.getElementById("detail-page");

const introReady = document.getElementById("intro-ready");
const typingBox = document.getElementById("typing-box");
const typingElement = document.getElementById("typing");
const passwordScreen = document.getElementById("password-screen");
const logoScreen = document.getElementById("ira-logo");

const detailTitle = document.getElementById("detail-title");
const detailEnglish = document.getElementById("detail-english");
const detailBody = document.getElementById("detail-body");
const backButton = document.getElementById("detail-back");

const notice = document.getElementById("notice");

let audioContext;
let noticeTimer;
let previousScroll = 0;
let currentPage = "main";

/* =====================================
   공통 기능
===================================== */

const wait = ms => new Promise(resolve => {
  setTimeout(resolve, ms);
});

function getAudioContext() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }

  return audioContext;
}

function playTone(frequency, duration, volume = 0.035) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = "square";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
}

function playTypingSound() {
  playTone(350 + Math.random() * 150, 0.025, 0.012);
}

function playErrorSound() {
  playTone(180, 0.18, 0.045);
  setTimeout(() => playTone(130, 0.25, 0.045), 180);
}

function showNotice(message = "아직 준비되지 않았습니다.") {
  const messageElement =
    notice.querySelector(".notice-message");

  messageElement.textContent = message;

  clearTimeout(noticeTimer);

  notice.classList.remove("show");
  void notice.offsetWidth;
  notice.classList.add("show");

  playErrorSound();

  noticeTimer = setTimeout(() => {
    notice.classList.remove("show");
  }, 2600);
}

/* =====================================
   GitHub images 폴더 이미지 연결
   파일명이 바뀌면 아래 경로를 수정해 주세요.
===================================== */
const iraImageMap = {
  "A002": "images/실험실에서 약을 건네는 의사.png",
  "A295": "images/카지노 단독.png",
  "A619": "images/황금 회중시계 머리의 신사-2 (1).png",
  "B774": "images/깃털 모자 쓴 사과 머리 수호자-3.png",
  "C111": "images/핑크 음소거 헤드의 따뜻한 뜨개질-4 (1).png",
  "C321": "images/보랏빛 수정별, 운석의 밤-5.png",
  "D469": "images/노란 우비의 하얀 구름 캐릭터-6.png",
  "E229": "images/한옥의 부채 든 황흑 호랑나비-7.png",
  "F193": "images/데이지 단독.png",
  "R": "images/푸른 액체를 든 기계손 연구원-7.png",
  "이강원": "images/클립보드를 든 은빛 연구자-5.png",
  "도현": "images/팔짱 낀 연구원 도현-6.png",
  "서시우": "images/책상에 기대 앉은 금발 시우-3.png",
  "박지현": "images/커피를 든 미소의 연구자-2.png",
  "알렉": "images/햇살 속 전술 남성의 경례-4.png",
  "박준호": "images/양손으로 머리를 묶는 박준호-1.png"
};

function iraProfileImage(key, name) {
  const file = iraImageMap[key];
  if (!file) return "이미지 삽입 예정";
  const src = file.split("/")
    .map(segment => encodeURIComponent(segment.normalize("NFD")))
    .join("/");
  // 이미지가 삭제되었거나 파일명이 다르면 '이미지 삽입 예정' 표시
  const img = document.createElement("img");
  img.src = src;
  img.alt = name;
  img.className = "ira-profile-photo";
  img.onerror = function () {
    this.replaceWith(document.createTextNode("이미지 삽입 예정"));
  };
  return img;
}

function fillIraImage(container, key, name) {
  const image = iraProfileImage(key, name);
  container.replaceChildren(image);
}

/* =====================================
   인트로 타이핑
===================================== */

const introLines = [
  "평화로웠던 지구에는 어느 날",
  "인간이 아닌 자들이 살기 시작했다.",
  "그런 그들을 격리시키기 위해 창설된 곳"
];

async function typeText(text) {
  for (const character of text) {
    typingElement.textContent += character;

    if (character !== " " && character !== "\n") {
      playTypingSound();
    }

    await wait(65);
  }
}

async function startIntro() {
  introReady.classList.add("hidden");
  typingBox.classList.remove("hidden");

  typingElement.textContent = "";

  for (let i = 0; i < introLines.length; i++) {
    await typeText(introLines[i]);

    if (i < introLines.length - 1) {
      typingElement.textContent += "\n";
      await wait(550);
    }
  }

  await wait(1200);

  typingBox.classList.add("hidden");
  passwordScreen.classList.remove("hidden");

  document.getElementById("password-input").focus();
}

document.getElementById("intro-begin")
  .addEventListener("click", startIntro);

/* =====================================
   비밀번호 인증
===================================== */

document.getElementById("password-form")
  .addEventListener("submit", event => {
    event.preventDefault();

    const input =
      document.getElementById("password-input");

    const status =
      document.getElementById("password-status");

    if (input.value === "3469") {
      passwordScreen.classList.add("hidden");
      logoScreen.classList.remove("hidden");

      playTone(700, 0.12, 0.025);
      setTimeout(
        () => playTone(1000, 0.2, 0.025),
        140
      );
    } else {
      status.textContent = "ACCESS DENIED";
      showNotice("비밀번호가 맞지 않습니다.");
      input.value = "";
      input.focus();
    }
  });

document.getElementById("start-button")
  .addEventListener("click", () => {
    mainSite.classList.remove("hidden");
    mainSite.style.display = "block";
    intro.classList.add("hidden");
    intro.style.display = "none";
    window.scrollTo(0, 0);
  });

/* =====================================
   페이지 이동
===================================== */

function setDetailHeading(title, english) {
  detailTitle.textContent = title;
  detailEnglish.textContent = english;
}

function openDetail(page) {
  previousScroll = window.scrollY;

  mainSite.classList.add("hidden");
  detailPage.classList.remove("hidden");

  currentPage = page;
  renderPage(page);

  window.scrollTo(0, 0);
}

function returnToMain() {
  detailPage.classList.add("hidden");
  mainSite.classList.remove("hidden");
  currentPage = "main";

  window.scrollTo({
    top: previousScroll,
    behavior: "instant"
  });
}

function returnToObject() {
  currentPage = "object";
  renderPage("object");
  window.scrollTo(0, 0);
}

backButton.addEventListener("click", () => {

  /* 오브젝트 헤드 연구원 기록 → 연구원 기록 */
  if (currentPage === "researchers:object") {
    currentPage = "researchers";
    renderPage("researchers");
    window.scrollTo(0, 0);
    return;
  }

  /* A/B/C/경비팀 → 오브젝트 헤드 */
  if (currentPage.startsWith("team:")) {
    returnToObject();
    return;
  }

  /* 일반 상세 페이지 → 메인 */
  returnToMain();
});


document.querySelectorAll("[data-page]")
  .forEach(button => {
    button.addEventListener("click", () => {
      openDetail(button.dataset.page);
    });
  });

/* =====================================
   잠긴 부서
===================================== */

document.querySelectorAll(".wide-card.locked")
  .forEach(button => {
    button.addEventListener("click", () => {
      showNotice("아직 준비되지 않았습니다.");
    });
  });

/* =====================================
   상세 페이지 공통 함수
===================================== */

function createPanel(title, content) {
  const panel = document.createElement("div");
  panel.className = "detail-panel";

  const heading = document.createElement("h2");
  heading.textContent = title;

  panel.appendChild(heading);

  if (typeof content === "string") {
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    panel.appendChild(paragraph);
  } else if (content) {
    panel.appendChild(content);
  }

  return panel;
}

/* =====================================
   상세 페이지 표시
===================================== */

function renderPage(page) {
  detailBody.replaceChildren();

  /* 오브젝트 헤드 */
  if (page === "object") {
    setDetailHeading(
      "오브젝트 헤드",
      "OBJECT HEAD DEPARTMENT"
    );

    detailTitle.innerHTML = `
      <span>오브젝트 헤드</span>
      <span class="director-badge">담당: R</span>
    `;

    renderObjectDepartment();
    return;
  }

  
/* =====================================
   연구원 기록 / 연구소장 도현
===================================== */

if (page === "researchers") {
  setDetailHeading(
    "연구원 기록",
    "RESEARCHER RECORDS / INTERNAL DATABASE"
  );

  const directorCard = document.createElement("article");
  directorCard.className = "object-record-card";

  directorCard.innerHTML = `
    <div class="object-record-body">

      <!-- 왼쪽 이미지 -->
      <div class="object-record-image">
        이미지 삽입 예정
      </div>

      <!-- 오른쪽 연구원 정보 -->
      <div class="object-record-info">

        <div class="object-record-heading">
          연구소장
        </div>

        <div class="object-info-line">
          <strong>이름:</strong> 도현
        </div>

        <div class="object-info-line">
          <strong>나이:</strong> 56
        </div>

        <div class="object-info-line">
          <strong>신장:</strong> 191cm
        </div>

        <div class="object-info-line">
          <strong>국적:</strong> 한국
        </div>

        <!-- 담당 업무 -->
        <div class="object-ability-box">
          <strong class="ability-title">담당</strong>
          <div class="ability-text">
            연구소 총괄
          </div>
        </div>

      </div>
    </div>
  `;

  fillIraImage(
    directorCard.querySelector(".object-record-image"),
    "도현",
    "도현"
  );

  detailBody.appendChild(directorCard);

/* =====================================
   연구원 기록 / 연구 부서 선택
===================================== */

const researcherSection = document.createElement("section");
researcherSection.className = "researcher-department-section";

researcherSection.innerHTML = `
  <div class="researcher-section-heading">
    <h2>연구 부서</h2>
    <p>DEPARTMENT RECORDS</p>
  </div>

  <div class="researcher-department-grid">

    <button class="researcher-department-card"
            data-researcher-team="object"
            type="button">
      <span class="researcher-card-index">
        DEPARTMENT 01
      </span>
      <strong>오브젝트 헤드</strong>
      <span class="researcher-card-en">OBJECT HEAD</span>
      <span class="researcher-card-arrow">↗</span>
    </button>

    <button class="researcher-department-card locked"
            type="button">
      <span class="researcher-card-index">
        DEPARTMENT 02 / LOCKED
      </span>
      <strong>수인</strong>
      <span class="researcher-card-en">THERIANTHROPE</span>
      <span class="researcher-card-arrow">⌁</span>
    </button>

    <button class="researcher-department-card locked"
            type="button">
      <span class="researcher-card-index">
        DEPARTMENT 03 / LOCKED
      </span>
      <strong>페이</strong>
      <span class="researcher-card-en">FAE</span>
      <span class="researcher-card-arrow">⌁</span>
    </button>

    <button class="researcher-department-card locked"
            type="button">
      <span class="researcher-card-index">
        DEPARTMENT 04 / LOCKED
      </span>
      <strong>촉수 / 슬라임</strong>
      <span class="researcher-card-en">TENTACLE / SLIME</span>
      <span class="researcher-card-arrow">⌁</span>
    </button>

    <button class="researcher-department-card locked"
            type="button">
      <span class="researcher-card-index">
        DEPARTMENT 05 / LOCKED
      </span>
      <strong>키메라</strong>
      <span class="researcher-card-en">CHIMERA</span>
      <span class="researcher-card-arrow">⌁</span>
    </button>

  </div>
`;

detailBody.appendChild(researcherSection);

/* 잠긴 부서 경고 */
researcherSection
  .querySelectorAll(".researcher-department-card.locked")
  .forEach(button => {
    button.addEventListener("click", () => {
      showNotice("아직 준비되지 않았습니다.");
    });
  });

/* 오브젝트 헤드 연구원 기록 */
researcherSection
  .querySelector('[data-researcher-team="object"]')
  .addEventListener("click", () => {
    currentPage = "researchers:object";
    renderPage(currentPage);
    window.scrollTo(0, 0);
  });

  return;
}


/* =====================================
   오브젝트 헤드 / 연구원 기록
===================================== */

if (page === "researchers:object") {
  setDetailHeading(
    "오브젝트 헤드",
    "RESEARCHER RECORDS / OBJECT HEAD"
  );

  /* -----------------------------
     공용 생성 함수
  ----------------------------- */

  function createResearcherProfileCard(data) {
    const card = document.createElement("article");
    card.className = "object-record-card researcher-record-card";

    card.innerHTML = `
      <div class="object-record-body">
        <div class="object-record-image researcher-record-image">
          이미지 삽입 예정
        </div>

        <div class="object-record-info">
          <div class="object-record-heading">
            ${data.rank}
          </div>

          <div class="object-info-line">
            <strong>이름:</strong> ${data.name}
          </div>

          <div class="object-info-line">
            <strong>나이:</strong> ${data.age}
          </div>

          <div class="object-info-line">
            <strong>신장:</strong> ${data.height}
          </div>

          <div class="object-info-line">
            <strong>국적:</strong> ${data.nationality}
          </div>

          <div class="object-ability-box">
            <div class="object-ability-title">담당</div>
            <div class="object-ability-text">${data.role}</div>
          </div>
        </div>
      </div>
    `;

    fillIraImage(card.querySelector(".researcher-record-image"), data.name, data.name);
    return card;
  }

  function createResearchMemberBox(title, text) {
    const box = document.createElement("div");
    box.className = "research-member-box";
    box.innerHTML = `
      <strong>${title}</strong>
      <span>${text}</span>
    `;
    return box;
  }

  function createResearchSectionTitle(text) {
    const title = document.createElement("div");
    title.className = "a-section-heading";
    title.innerHTML = `<h2>${text}</h2>`;
    return title;
  }

  /* -----------------------------
     수석연구원
  ----------------------------- */

  const chiefResearcher = {
    rank: "수석연구원",
    name: "R",
    age: "???",
    height: "190cm",
    nationality: "???",
    role: "오브젝트 헤드 팀 총괄, 약물 전공"
  };

  detailBody.appendChild(
    createResearcherProfileCard(chiefResearcher)
  );

  /* -----------------------------
     A팀
  ----------------------------- */

  detailBody.appendChild(
    createResearchSectionTitle("A팀")
  );

  const teamALeader = {
    rank: "책임연구원",
    name: "이강원",
    age: "29",
    height: "184cm",
    nationality: "한국",
    role: "A팀 총괄, 연구 기록 보안"
  };

  const teamAResearcher = {
    rank: "연구원",
    name: "박준호",
    age: "23",
    height: "181cm",
    nationality: "한국",
    role: "오브젝트 헤드 뇌(?) 분석"
  };

  detailBody.appendChild(
    createResearcherProfileCard(teamALeader)
  );

  detailBody.appendChild(
    createResearcherProfileCard(teamAResearcher)
  );

  const teamABoxWrap = document.createElement("div");
  teamABoxWrap.className = "research-member-list";

  teamABoxWrap.appendChild(
    createResearchMemberBox("선임연구원", "이휼, 김사화, 마리 등")
  );
  teamABoxWrap.appendChild(
    createResearchMemberBox("연구원", "장효인, 홍재우 등")
  );

  detailBody.appendChild(teamABoxWrap);

  /* -----------------------------
     B팀
  ----------------------------- */

  detailBody.appendChild(
    createResearchSectionTitle("B팀")
  );

  const teamBLeader = {
    rank: "책임연구원",
    name: "박지현",
    age: "34",
    height: "171cm",
    nationality: "한국인",
    role: "B팀 총괄, 생체 데이터 분석"
  };

  detailBody.appendChild(
    createResearcherProfileCard(teamBLeader)
  );

  const teamBBoxWrap = document.createElement("div");
  teamBBoxWrap.className = "research-member-list";

  teamBBoxWrap.appendChild(
    createResearchMemberBox("선임연구원", "김재휘, 윤경진, 김현호 등")
  );
  teamBBoxWrap.appendChild(
    createResearchMemberBox("연구원", "박민성, 조서진 등")
  );

  detailBody.appendChild(teamBBoxWrap);

  /* -----------------------------
     C팀
  ----------------------------- */

  detailBody.appendChild(
    createResearchSectionTitle("C팀")
  );

  const teamCLeader = {
    rank: "책임연구원",
    name: "서시우",
    age: "31",
    height: "187cm",
    nationality: "한국인",
    role: "C팀 총괄, 사육, 상담"
  };

  detailBody.appendChild(
    createResearcherProfileCard(teamCLeader)
  );

  const teamCBoxWrap = document.createElement("div");
  teamCBoxWrap.className = "research-member-list";

  teamCBoxWrap.appendChild(
    createResearchMemberBox("선임연구원", "유재인, 조예준, 윤시환 등")
  );
  teamCBoxWrap.appendChild(
    createResearchMemberBox("연구원", "톰, 서민준 등")
  );

  detailBody.appendChild(teamCBoxWrap);

  return;
}

  
/* =====================================
   약물 및 제품 데이터베이스
===================================== */

if (page === "products") {
  setDetailHeading(
    "약물 및 제품",
    "MEDICINES & PRODUCTS / INTERNAL DATABASE"
  );

  /* 기본 설명 */
  const description = document.createElement("div");
  description.className = "product-description-panel";

  description.innerHTML = `
    <h2>약물 및 제품 설명</h2>

    <p>1. 등급별 효과가 다르다.</p>
    <p>2. 책임연구원 이상의 허가가 떨어질 경우만 사용 가능</p>
    <p>3. 능력을 잘 읽고 사용할 것</p>
  `;

  detailBody.appendChild(description);

  /* =====================================
     물건 데이터
  ===================================== */

  const objectProducts = [
    {
      name: "복종해줘",
      grade: "S",
      ability: "상대방의 목에 채운다면 상대는 무조건 복종하게 됨",
      sideEffect: "과도한 집착 유발 / 실패 시 역으로 돌아옴"
    },
    {
      name: "안녕 안녕",
      grade: "A",
      ability: "착용 시 상대의 호감을 유발",
      sideEffect: "집착하는 자가 나올 수도 있음"
    },
    {
      name: "귀여워 질래!",
      grade: "B",
      ability: "자기 전 귀여워질래!(마스크팩)을 붙이고 자면 다음 날 귀여워짐",
      sideEffect: "과도한 사용은 얼굴 근육을 망가뜨림"
    },
    {
      name: "포박줄",
      grade: "B",
      ability: "모든 것을 포박",
      sideEffect: "3대 300 이하 사용 시 자신이 포박됨"
    },
    {
      name: "비상식량",
      grade: "C",
      ability: "3일간 생존에 필요한 모든 영양분 공급",
      sideEffect: "없음"
    },
    {
      name: "편안해",
      grade: "D",
      ability: "차분해지는 음악을 들려준다",
      sideEffect: "과다 사용 시 분리 불안을 겪음"
    }
  ];

  /* =====================================
     물약 데이터
  ===================================== */

  const potionProducts = [
    {
      name: "사랑의 묘약",
      grade: "S",
      ability: "먹으면 처음 본 상대에게 사랑에 빠짐",
      sideEffect: "집착, 강압적으로 변함"
    },
    {
      name: "재생물약",
      grade: "A",
      ability: "복용 후 원하는 신체를 재생",
      sideEffect: "가끔 원하는 신체가 아닌 다른 신체가 재생됨"
    },
    {
      name: "다른사람이 될거야",
      grade: "A",
      ability: "복용 후 자고 일어나면 원하는 모습이 됨 (24시간)",
      sideEffect: "두통, 환각"
    },
    {
      name: "랜덤초능력",
      grade: "B",
      ability: "1시간 동안 랜덤 초능력",
      sideEffect: "쓸데없는 게 나올 수도 있다"
    },
    {
      name: "No Fear",
      grade: "C",
      ability: "12시간 동안 두려움을 없애줌",
      sideEffect: "과다 복용 시 감정 둔화"
    },
    {
      name: "수면약",
      grade: "D",
      ability: "먹는 즉시 강한 잠이 몰려옴",
      sideEffect: "과다 복용 시 식물인간 상태가 될 수도"
    }
  ];

  /* =====================================
     소제목 생성
  ===================================== */

  function createProductHeading(title) {
    const heading = document.createElement("div");
    heading.className = "product-section-heading";

    const h2 = document.createElement("h2");
    h2.textContent = title;

    heading.appendChild(h2);
    return heading;
  }

  /* =====================================
     개별 제품 카드 생성
  ===================================== */

  function createProductCard(data) {
    const card = document.createElement("article");
    card.className = "ira-product-card";

    const header = document.createElement("div");
    header.className = "ira-product-header";

    const name = document.createElement("h3");
    name.textContent = data.name;

    const grade = document.createElement("span");
    grade.className = "ira-product-grade";
    grade.textContent = data.grade + "급";

    header.appendChild(name);
    header.appendChild(grade);

    const ability = document.createElement("div");
    ability.className = "ira-product-ability";

    const abilityLabel = document.createElement("strong");
    abilityLabel.textContent = "능력";

    const abilityText = document.createElement("p");
    abilityText.textContent = data.ability;

    ability.appendChild(abilityLabel);
    ability.appendChild(abilityText);

    const sideEffect = document.createElement("div");
    sideEffect.className = "ira-product-side-effect";

    const sideLabel = document.createElement("strong");
    sideLabel.textContent = "부작용";

    const sideText = document.createElement("p");
    sideText.textContent = data.sideEffect;

    sideEffect.appendChild(sideLabel);
    sideEffect.appendChild(sideText);

    card.appendChild(header);
    card.appendChild(ability);
    card.appendChild(sideEffect);

    return card;
  }

  /* =====================================
     물건 표시
  ===================================== */

  detailBody.appendChild(
    createProductHeading("물건")
  );

  objectProducts.forEach(product => {
    detailBody.appendChild(
      createProductCard(product)
    );
  });

  /* =====================================
     물약 표시
  ===================================== */

  detailBody.appendChild(
    createProductHeading("물약")
  );

  potionProducts.forEach(product => {
    detailBody.appendChild(
      createProductCard(product)
    );
  });

  return;
}


  /* 팀별 상세 페이지 */
  if (page.startsWith("team:")) {
    const teamName = page.slice(5);

    setDetailHeading(
      teamName,
      "OBJECT HEAD / TEAM INFORMATION"
    );

   
    /* A팀 */
    if (teamName === "A팀") {
      detailTitle.innerHTML = `
        <span>A팀</span>
        <span class="director-badge">담당: 이강헌</span>
      `;

      renderTeamA();
      return;
    }

    /* B팀 */
    if (teamName === "B팀") {
      detailTitle.innerHTML = `
        <span>B팀</span>
        <span class="director-badge">담당: 박지현</span>
      `;

      renderTeamB();
      return;
    }
    
/* C팀 */
if (teamName === "C팀") {
  detailTitle.innerHTML = `
    <span>C팀</span>
    <span class="director-badge">담당: 서시우</span>
  `;

  renderTeamC();
  return;
}
    if (teamName === "경비팀") {
  detailTitle.innerHTML = `
    <span>경비팀</span>
    <span class="director-badge">담당: 경비팀</span>
  `;
  renderGuardTeam();
  return;
}
    /* 다른 팀 */
    detailBody.appendChild(
      createPanel(
        teamName,
        "팀 상세 정보 등록 예정"
      )
    );
  }
}

/* =====================================
   A팀 / 개체 데이터
===================================== */

const teamARecords = [
  {
    id: "A002",
    grade: "4급",
    name: "메디안",
    head: "알약통",
    gender: "남성형",
    height: "209cm",
    ability:
      "사망, 사망에 가까운 상태가 아니라면 어떤 약이든 처방 가능"
  },

  {
    id: "A295",
    grade: "3급",
    name: "베가스",
    head: "트럼프카드",
    gender: "남성형",
    height: "198cm",
    ability:
      "게임을 해서 이길 경우 신체를 가져감, 질 경우 원하는 신체를 선물함"
  },

  {
    id: "A619",
    grade: "1급",
    name: "아마라",
    head: "회중시계",
    gender: "남성형",
    height: "265cm",
    ability:
      "닿는 모든 것의 시간을 조종"
  }
];

/* =====================================
   개체 카드 생성
===================================== */

function createObjectRecordCard(data) {
  const card = document.createElement("article");
  card.className = "object-record-card";

  card.innerHTML = `
    <div class="object-record-body">

     

<!-- 왼쪽 이미지 -->
<div class="object-record-image">
  이미지 삽입 예정
</div>

      <!-- 오른쪽 개체 정보 -->
      <div class="object-record-info">

        <div class="object-record-heading">
          ${data.id} / ${data.grade}
        </div>

        <div class="object-info-line">
          <strong>개체명:</strong> ${data.name}
        </div>

        <div class="object-info-line">
          <strong>헤드:</strong> ${data.head}
        </div>

        <div class="object-info-line">
          <strong>성별:</strong> ${data.gender}
        </div>

        <div class="object-info-line">
          <strong>키:</strong> ${data.height}
        </div>

        <!-- 능력 -->
        <div class="object-ability-box">
          <strong class="ability-title">능력</strong>
          <div class="ability-text">
            ${data.ability}
          </div>
        </div>

      </div>
    </div>
  `;

  fillIraImage(card.querySelector(".object-record-image"), data.id, data.name);
  return card;
}

/* =====================================
   A팀 페이지
===================================== */

function renderTeamA() {

  /* 관리 번호 범위 */
  const numberBox = document.createElement("div");
  numberBox.className = "management-number";

  numberBox.innerHTML = `
    <span class="management-label">관리 번호:</span>
    <span>A000~B999</span>
  `;

  detailBody.appendChild(numberBox);

  /* A번대 소제목 */
  const sectionTitle = document.createElement("div");
  sectionTitle.className = "a-section-heading";

  sectionTitle.innerHTML = `
    <h2>A번대: 사물</h2>
  `;

  detailBody.appendChild(sectionTitle);

  
/* A번대 개체 카드 3개 */
teamARecords.forEach(record => {
  detailBody.appendChild(
    createObjectRecordCard(record)
  );
});

/* =====================================
   B번대: 음식
===================================== */

/* B번대 소제목 */
const sectionB = document.createElement("div");
sectionB.className = "a-section-heading";

sectionB.innerHTML = `
  <h2>B번대: 음식</h2>
`;

detailBody.appendChild(sectionB);

/* B774 / 3급 - 로버트 */
const robert = {
  id: "B774",
  grade: "3급",
  name: "로버트",
  head: "사과",
  gender: "남성형",
  height: "189cm",
  ability: "악한 자를 화살로 쏴 저주를 건다"
};

detailBody.appendChild(
  createObjectRecordCard(robert)
);

} // renderTeamA() 함수 끝

/* =====================================
   B팀 / 개체 데이터
===================================== */

const teamBRecords = [
  {
    id: "C111",
    grade: "5급",
    name: "사일런",
    head: "음소거",
    gender: "남성형",
    height: "250cm",
    ability: "반경 50m까지의 소리를 없앨 수 있음"
  },
  {
    id: "C321",
    grade: "3급",
    name: "루시우스",
    head: "팔각성",
    gender: "남성형",
    height: "256cm",
    ability: "손가락을 튕겨 유성을 떨어뜨림"
  },
  {
    id: "D469",
    grade: "2급",
    name: "클라디야",
    head: "구름",
    gender: "남성형",
    height: "218cm",
    ability: "날씨를 조절(비,번개,구름)"
  }
];

/* =====================================
   B팀 페이지
===================================== */

function renderTeamB() {
  const numberBox = document.createElement("div");
  numberBox.className = "management-number";

  numberBox.innerHTML = `
    <span class="management-label">관리 번호:</span>
    <span>C000~D999</span>
  `;

  detailBody.appendChild(numberBox);

  /* C번대: 도형/기호 */
  const sectionC = document.createElement("div");
  sectionC.className = "a-section-heading";
  sectionC.innerHTML = `<h2>C번대: 도형/기호</h2>`;

  detailBody.appendChild(sectionC);

  teamBRecords
    .filter(record => record.id.startsWith("C"))
    .forEach(record => {
      detailBody.appendChild(
        createObjectRecordCard(record)
      );
    });

  /* D번대: 기후 */
  const sectionD = document.createElement("div");
  sectionD.className = "a-section-heading";
  sectionD.innerHTML = `<h2>D번대: 기후</h2>`;

  detailBody.appendChild(sectionD);

  teamBRecords
    .filter(record => record.id.startsWith("D"))
    .forEach(record => {
      detailBody.appendChild(
        createObjectRecordCard(record)
      );
    });
}

/* =====================================
   C팀 / 개체 데이터
===================================== */

const teamCRecords = [
  {
    id: "E229",
    grade: "2급",
    name: "비호",
    head: "호랑나비",
    gender: "남성형",
    height: "193cm",
    ability: "부채를 흔들어 도술을 부림"
  },
  {
    id: "F193",
    grade: "1급",
    name: "러쉬",
    head: "데이지",
    gender: "남성형",
    height: "276cm",
    ability: "손에 닿는 생명의 생사를 정함"
  }
];

/* =====================================
   C팀 페이지
===================================== */

function renderTeamC() {

  /* 관리 번호 범위 */
  const numberBox = document.createElement("div");
  numberBox.className = "management-number";

  numberBox.innerHTML = `
    <span class="management-label">관리 번호:</span>
    <span>E000~F999</span>
  `;

  detailBody.appendChild(numberBox);

  /* E번대: 곤충 */
  const sectionE = document.createElement("div");
  sectionE.className = "a-section-heading";

  sectionE.innerHTML = `
    <h2>E번대: 곤충</h2>
  `;

  detailBody.appendChild(sectionE);

  /* E번대 개체 */
  teamCRecords
    .filter(record => record.id.startsWith("E"))
    .forEach(record => {
      detailBody.appendChild(
        createObjectRecordCard(record)
      );
    });

  /* F번대 */
  const sectionF = document.createElement("div");
  sectionF.className = "a-section-heading";

  sectionF.innerHTML = `
    <h2>F번대</h2>
  `;

  detailBody.appendChild(sectionF);

  /* F번대 개체 */
  teamCRecords
    .filter(record => record.id.startsWith("F"))
    .forEach(record => {
      detailBody.appendChild(
        createObjectRecordCard(record)
      );
    });
}

/* =====================================
   경비팀 페이지
===================================== */

function renderGuardTeam() {

  /* A1팀 제목 */
  const sectionTitle = document.createElement("div");
  sectionTitle.className = "guard-section-heading";

  sectionTitle.innerHTML = `
    <h2>A1팀</h2>
  `;

  detailBody.appendChild(sectionTitle);

  /* A1팀 팀장 - 알렉 */
  const alex = {
    rank: "팀장",
    name: "알렉",
    age: "26",
    height: "196cm",
    nationality: "한국계 미국인",
    role: "시설 보안, 경비 총괄"
  };

  /* 알렉 프로필 */
  detailBody.appendChild(
    createGuardProfileCard(alex)
  );

  /* A1팀 경비 인원 명단 */
  const guardMembers = [
    {
      role: "부팀장",
      names: "이설아"
    },
    {
      role: "대원",
      names: "카이, 곽사관, 편고연 등"
    },
    {
      role: "수습",
      names: "이지독, 유나 등"
    }
  ];

  /* 명단 박스 생성 */
  const memberList = document.createElement("div");
  memberList.className = "guard-member-list";

  guardMembers.forEach(member => {
    const box = document.createElement("div");
    box.className = "guard-member-box";

    box.innerHTML = `
      <strong>${member.role}:</strong>
      <span>${member.names}</span>
    `;

    memberList.appendChild(box);
  });

  detailBody.appendChild(memberList);

/* =====================================
   경비팀 A2팀 / A3팀 명단
===================================== */

const additionalGuardTeams = [
  {
    team: "A2팀",
    members: [
      { role: "팀장", names: "류빈" },
      { role: "부팀장", names: "백가온" },
      { role: "대원", names: "정미교, 김태미, 이준서 등" },
      { role: "수습", names: "오승민, 아사 등" }
    ]
  },
  {
    team: "A3팀",
    members: [
      { role: "팀장", names: "한사후" },
      { role: "부팀장", names: "최하람" },
      { role: "대원", names: "차휘민, 유건빈, 박경탁 등" },
      { role: "수습", names: "변광희 등" }
    ]
  }
];

/* 팀별 제목 + 인원 명단 생성 */
additionalGuardTeams.forEach(team => {

  /* 팀 제목 */
  const teamHeading = document.createElement("div");
  teamHeading.className = "guard-section-heading";

  teamHeading.innerHTML = `
    <h2>${team.team}</h2>
  `;

  detailBody.appendChild(teamHeading);

  /* 명단 박스 */
  const teamMemberList = document.createElement("div");
  teamMemberList.className = "guard-member-list";

  team.members.forEach(member => {
    const box = document.createElement("div");
    box.className = "guard-member-box";

    box.innerHTML = `
      <strong>${member.role}:</strong>
      <span>${member.names}</span>
    `;

    teamMemberList.appendChild(box);
  });

  detailBody.appendChild(teamMemberList);
});

} // renderGuardTeam 함수 끝



/* =====================================
   경비팀 / 연구원 기록과 동일한 프로필
===================================== */

function createGuardProfileCard(data) {
  const card = document.createElement("article");

  /* 연구원 카드와 같은 디자인 사용 */
  card.className = "object-record-card guard-record-card";

  card.innerHTML = `
    <div class="object-record-body">

      <!-- 왼쪽 이미지 -->
      <div class="object-record-image">
        이미지 삽입 예정
      </div>

      <!-- 오른쪽 정보 -->
      <div class="object-record-info">

        <!-- 직급 -->
        <div class="object-record-heading">
          ${data.rank}
        </div>

        <div class="object-info-line">
          <strong>이름:</strong> ${data.name}
        </div>

        <div class="object-info-line">
          <strong>나이:</strong> ${data.age}
        </div>

        <div class="object-info-line">
          <strong>신장:</strong> ${data.height}
        </div>

        <div class="object-info-line">
          <strong>국적:</strong> ${data.nationality}
        </div>

        <!-- 담당 -->
        <div class="object-ability-box">
          <strong class="ability-title">담당</strong>
          <div class="ability-text">${data.role}</div>
        </div>

      </div>
    </div>
  `;

  fillIraImage(card.querySelector(".object-record-image"), data.name, data.name);

  return card;
}

/* =====================================
   오브젝트 헤드 상세 페이지
===================================== */

function renderObjectDepartment() {

  /* 오브젝트 헤드 정의 */
  const definition = document.createElement("div");
  definition.className = "detail-panel";

  definition.innerHTML = `
    <h2>오브젝트 헤드</h2>

    <p>
      1. 인간의 몸에 머리는 사물이나 음식 따위인 것
    </p>

    <p>
      2. 얼굴의 형태에 따라 능력이 다르다
    </p>

    <p>
      3. 등급에 따라 수명이 다르기도 하다
    </p>
  `;

  detailBody.appendChild(definition);

  /* 팀 선택 */
  const teams = document.createElement("div");
  teams.className = "detail-panel";

  teams.innerHTML = `
    <h2>팀</h2>

    <div class="object-team-grid">

      <button class="object-team-button" data-team="A팀">
        A팀 <span>→</span>
      </button>

      <button class="object-team-button" data-team="B팀">
        B팀 <span>→</span>
      </button>

      <button class="object-team-button" data-team="C팀">
        C팀 <span>→</span>
      </button>

      <button class="object-team-button" data-team="경비팀">
        경비팀 <span>→</span>
      </button>

    </div>
  `;

  detailBody.appendChild(teams);

  teams.querySelectorAll(".object-team-button")
    .forEach(button => {
      button.addEventListener("click", () => {
        showObjectTeam(button.dataset.team);
      });
    });
}

function showObjectTeam(teamName) {
  currentPage = "team:" + teamName;
  renderPage(currentPage);
  window.scrollTo(0, 0);
}
