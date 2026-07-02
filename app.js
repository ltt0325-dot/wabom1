const IMAGE_PATHS = {
  slide1: "images/slide1.jpg",
  slide2: "images/slide2.jpg",
  slide3: "images/slide3.jpg",
  slide4: "images/slide4.jpg",
  slide5: "images/slide5.jpg",
  storyDetail: "images/story-detail.jpg",
  authorProfile: "images/author-profile.jpg",
  authorGallery1: "images/author-gallery-1.jpg",
  authorGallery2: "images/author-gallery-2.jpg",
  authorGallery3: "images/author-gallery-3.jpg",
  authorGallery4: "images/author-gallery-4.jpg",
  authorGallery5: "images/author-gallery-5.jpg"
};

const IDUS_LINK = "https://www.idus.com/v2/product/2b798f2f-a12d-4d34-954b-f4f3fa539c2d?search_word=%EC%99%80%EB%B4%84%EC%BA%98%EB%A6%AC&keyword_channel=user";

const EDITIONS_DATA = {
  golf: { label: "골프 선물", title: "골프 선물 에디션", sub: "첫 라운딩, 버디, 홀인원 기념", set: "4구 세트", brand: "타이틀리스트 변경 추천", postcard: "손글씨 엽서 추가", price: "총 60,000원 상당", image: "slide3", desc: "필드 위의 특별한 기록과 동반자와의 추억을 오래 남기기 좋은 구성입니다." },
  anniversary: { label: "생일 축하", title: "생일 축하 에디션", sub: "친구, 연인, 가족을 위한 선물", set: "3구 세트", brand: "기본 Volvik 2피스", postcard: "손글씨 엽서 추가", price: "총 45,000원 상당", image: "slide2", desc: "부담 없는 구성에 진심 어린 문구를 더해 기억에 남는 생일 선물을 완성합니다." },
  promotion: { label: "승진 축하", title: "승진 축하 에디션", sub: "직장 상사, 동료, 임원 선물", set: "3구 세트", brand: "타이틀리스트 변경 추천", postcard: "손글씨 엽서 추가", price: "총 52,500원 상당", image: "slide2", desc: "비즈니스 선물에 어울리는 격식과 응원의 메시지를 함께 전합니다." },
  retirement: { label: "퇴임 기념", title: "퇴임 기념 에디션", sub: "존경과 감사의 마음", set: "6구 자석상자 패키지", brand: "타이틀리스트 변경 추천", postcard: "손글씨 엽서 포함", price: "총 90,000원 상당", image: "slide5", desc: "오랜 시간의 노고와 품격을 담아 전하기 좋은 고급 패키지입니다." },
  wedding: { label: "결혼 축하", title: "결혼 축하 에디션", sub: "골프 커플과 신혼부부 선물", set: "4구 세트", brand: "기본 Volvik 2피스", postcard: "손글씨 엽서 추가", price: "총 50,000원 상당", image: "slide3", desc: "두 사람의 이름과 축복의 문구를 나누어 담기 좋은 커플 구성입니다." },
  parents: { label: "어버이날", title: "어버이날 에디션", sub: "부모님 감사 선물", set: "6구 자석상자 패키지", brand: "기본 Volvik 2피스", postcard: "손글씨 엽서 포함", price: "총 70,000원 상당", image: "slide5", desc: "감사의 마음을 고급 포장과 정성스러운 문구로 전하는 구성입니다." },
  love: { label: "사랑 고백", title: "사랑 고백 에디션", sub: "연인과 배우자를 위한 응원", set: "2구 세트", brand: "기본 Volvik 2피스", postcard: "손글씨 엽서 추가", price: "총 30,000원 상당", image: "slide1", desc: "일상 속 응원과 애정을 작고 특별한 선물로 전합니다." },
  meeting: { label: "상견례", title: "상견례 에디션", sub: "첫 만남을 위한 단정한 선물", set: "6구 자석상자 패키지", brand: "기본 Volvik 2피스", postcard: "손글씨 엽서 포함", price: "총 70,000원 상당", image: "slide5", desc: "첫 인사의 어색함을 풀어주는 품격 있는 보자기 포장 구성입니다." }
};

class WabomApp {
  constructor() { this.activeEditionKey = "golf"; }
  init() { this.setupImages(); this.setupLinks(); this.setupNavigation(); this.renderEditionChips(); this.renderEditionWidget(); this.setupScrollspy(); }
  setupImages() {
    const map = { "img-story-detail": "storyDetail", "img-gallery-1": "slide1", "img-gallery-2": "slide2", "img-gallery-3": "slide3", "img-gallery-4": "slide4", "img-gallery-5": "slide5", "img-author-profile": "authorProfile", "img-author-gallery-1": "authorGallery1", "img-author-gallery-2": "authorGallery2", "img-author-gallery-3": "authorGallery3", "img-author-gallery-4": "authorGallery4", "img-author-gallery-5": "authorGallery5" };
    Object.entries(map).forEach(([id, key]) => { const el = document.getElementById(id); if (el) el.src = IMAGE_PATHS[key]; });
  }
  setupLinks() { document.querySelectorAll(".idus-buy-btn, .review-more-btn").forEach((el) => { el.href = IDUS_LINK; }); }
  setupNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => { const id = link.getAttribute("href").slice(1); if (!id) return; event.preventDefault(); this.scrollToSection(id); }));
    document.querySelectorAll("[data-scroll]").forEach((btn) => btn.addEventListener("click", () => this.scrollToSection(btn.dataset.scroll)));
    document.querySelectorAll("[data-edition-jump]").forEach((btn) => btn.addEventListener("click", () => { this.activeEditionKey = btn.dataset.editionJump; this.renderEditionWidget(); this.scrollToSection("edition-section"); }));
  }
  scrollToSection(id) { const target = document.getElementById(id); if (!target) return; window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 28, behavior: "smooth" }); }
  renderEditionChips() {
    const box = document.getElementById("edition-chips"); if (!box) return;
    box.innerHTML = Object.entries(EDITIONS_DATA).map(([key, data]) => '<button class="edition-chip" type="button" data-edition="' + key + '">' + data.label + '</button>').join("");
    box.addEventListener("click", (event) => { const button = event.target.closest("button[data-edition]"); if (!button) return; this.activeEditionKey = button.dataset.edition; this.renderEditionWidget(); });
  }
  renderEditionWidget() {
    const data = EDITIONS_DATA[this.activeEditionKey]; const container = document.getElementById("edition-detail-card"); if (!data || !container) return;
    document.querySelectorAll(".edition-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.edition === this.activeEditionKey));
    container.innerHTML = '<div class="edition-content-grid"><div class="edition-visual-box"><img src="' + IMAGE_PATHS[data.image] + '" alt="' + data.title + '"><span>추천 구성</span></div><div class="edition-copy"><p class="edition-eyebrow">' + data.label + '</p><h3>' + data.title + '</h3><p class="edition-sub">' + data.sub + '</p><p>' + data.desc + '</p><dl><div><dt>구성</dt><dd>' + data.set + '</dd></div><div><dt>골프공</dt><dd>' + data.brand + '</dd></div><div><dt>메시지</dt><dd>' + data.postcard + '</dd></div></dl><strong class="edition-price">' + data.price + '</strong></div></div>';
  }
  setupScrollspy() {
    const ids = ["tab-story", "tab-gallery", "edition-section", "tab-review", "view-author"]; const sticky = document.getElementById("sticky-bottom-bar");
    const update = () => { const scrollY = window.scrollY || window.pageYOffset; if (sticky) sticky.classList.toggle("hidden", scrollY <= 420); let active = ""; ids.forEach((id) => { const section = document.getElementById(id); if (section && scrollY >= section.offsetTop - 180) active = id; }); document.querySelectorAll(".side-nav-item").forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + active)); };
    window.addEventListener("scroll", update, { passive: true }); update();
  }
}

window.addEventListener("DOMContentLoaded", () => new WabomApp().init());