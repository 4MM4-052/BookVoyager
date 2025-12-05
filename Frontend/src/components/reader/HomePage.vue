<template>
  <div class="home-background">
    <div class="home-page">
      <LoadingSpinner :show="loading" />
      <div class="container py-5">
        <div class="row">
          <div class="col-md-8 mx-auto text-center">
            <section class="hero-section">
              <div class="hero-slider">
                <div
                  class="hero-slide"
                  v-for="(slide, i) in slides"
                  :key="i"
                  :class="{ active: i === currentSlide }"
                >
                  <div class="hero-content">
                    <div
                      class="image-side"
                      :style="{ backgroundImage: `url(${slide.image})` }"
                    ></div>

                    <div class="text-side">
                      <div class="text-inner">
                        <h1>{{ slide.title }}</h1>
                        <p class="desc">{{ slide.desc }}</p>
                        <div class="highlight-box">
                          <i class="fas fa-quote-left"></i>
                          <p class="quote">{{ slide.quote }}</p>
                          <i class="fas fa-quote-right"></i>
                        </div>

                        <div class="extra-info">
                          <div
                            class="info-item"
                            v-for="(info, idx) in slide.info"
                            :key="idx"
                          >
                            <i :class="info.icon"></i>
                            <span>{{ info.text }}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="overlay"></div>
                  </div>
                </div>

                <!-- Nút chuyển slide -->
                <button class="slide-btn prev" @click="prevSlide">
                  <i class="fas fa-chevron-left"></i>
                </button>
                <button class="slide-btn next" @click="nextSlide">
                  <i class="fas fa-chevron-right"></i>
                </button>
              </div>
            </section>

            <!-- Giới thiệu -->
            <section
              class="py-5"
              style="
                background: rgba(243, 230, 240, 0.89); /* hồng nhẹ trong suốt */
                font-family: 'Times New Roman', serif;
                border-radius: 20px;
                box-shadow: 0 8px 20px rgba(224, 82, 132, 0.2);
                padding: 3rem 1rem;
                max-width: 1400px;
                margin: 2rem auto;
              "
            >
              <div
                class="containers d-flex flex-column-reverse flex-lg-row align-items-center justify-content-between gap-4"
              >
                <!-- Left content -->
                <div style="flex: 1 1 500px; min-width: 320px">
                  <h5
                    class="text-uppercase fw-bold"
                    style="
                      color: #d6007d;
                      font-weight: 700;
                      font-size: 1.3rem;
                      letter-spacing: 1.2px;
                      margin-bottom: 0.75rem;
                    "
                  >
                    Giới thiệu
                  </h5>
                  <h2
                    class="fw-bold"
                    style="
                      font-size: 2.5rem;
                      color: #3a3a3a;
                      margin-bottom: 1.2rem;
                      line-height: 1.2;
                    "
                  >
                    Chào mừng đến với
                  </h2>

                  <div class="d-flex align-items-center gap-3 mb-4">
                    <img
                      src="../../assets/logo.png"
                      alt="Logo"
                      style="
                        width: 78px;
                        border-radius: 10px;
                        box-shadow: 0 4px 10px rgba(214, 0, 125, 0.3);
                      "
                    />
                    <h3
                      class="fw-bold"
                      style="color: #d6007d; margin: 0; font-size: 1.6rem"
                    >
                      BookVoyager – Hành trình vô tận qua đại dương tri thức
                    </h3>
                  </div>

                  <p
                    class="mb-3"
                    style="
                      color: #000000;
                      line-height: 1.75;
                      font-size: 1.07rem;
                      font-weight: 500;
                    "
                  >
                    <strong>BookVoyager </strong>là hành trình không hồi kết qua
                    đại dương của tri thức và trí tưởng tượng, nơi mỗi cuốn sách
                    mở ra một thế giới bí ẩn đang chờ được khám phá. Chúng tôi
                    tin rằng trong từng trang sách ẩn chứa những cuộc phiêu lưu
                    kỳ diệu, dẫn lối bạn đến những chiều sâu nội tâm, vùng đất
                    chưa từng được đặt chân tới và những ý tưởng có thể thay đổi
                    cả thế giới.
                  </p>
                  <p
                    style="
                      color: #000000;
                      line-height: 1.75;
                      font-size: 1.1rem;
                      font-weight: 500;
                    "
                  >
                    Hãy cùng chúng tôi bước vào hành trình ấy — nơi tri thức trở
                    thành la bàn, trí tưởng tượng là cánh buồm, và bạn chính là
                    người du hành giữa vô vàn vũ trụ được viết nên bằng chữ.
                  </p>

                  <div
                    style="
                      display: flex;
                      gap: 1.8rem;
                      margin-top: 2.5rem;
                      flex-wrap: wrap;
                    "
                  >
                    <div
                      style="
                        background-color: rgba(214, 0, 125, 0.12);
                        padding: 0.8rem 2.5rem;
                        border-radius: 16px;
                        text-align: center;
                        flex: 1 1 150px;
                        box-shadow: 0 4px 8px rgba(214, 0, 125, 0.15);
                        transition: transform 0.3s ease;
                        cursor: default;
                      "
                      @mouseover="
                        (e) => (e.currentTarget.style.transform = 'scale(1.05)')
                      "
                      @mouseleave="
                        (e) => (e.currentTarget.style.transform = 'scale(1)')
                      "
                    >
                      <h2
                        style="
                          margin: 0;
                          color: #d6007d;
                          font-weight: 800;
                          font-size: 2.2rem;
                        "
                      >
                        &gt; 3
                      </h2>
                      <p
                        style="
                          margin: 0;
                          font-size: 1.25rem;
                          font-weight: 700;
                          color: #d6007d;
                          font-family: 'Times New Roman', serif;
                        "
                      >
                        Năm Lan Tỏa Tri Thức
                      </p>
                    </div>

                    <div
                      style="
                        background-color: rgba(214, 0, 125, 0.12);
                        padding: 0.8rem 2.5rem;
                        border-radius: 16px;
                        text-align: center;
                        flex: 1 1 150px;
                        box-shadow: 0 4px 8px rgba(214, 0, 125, 0.15);
                        transition: transform 0.3s ease;
                        cursor: default;
                      "
                      @mouseover="
                        (e) => (e.currentTarget.style.transform = 'scale(1.05)')
                      "
                      @mouseleave="
                        (e) => (e.currentTarget.style.transform = 'scale(1)')
                      "
                    >
                      <h2
                        style="
                          margin: 0;
                          color: #d6007d;
                          font-weight: 800;
                          font-size: 2.2rem;
                        "
                      >
                        &gt; 5
                      </h2>
                      <p
                        style="
                          margin: 0;
                          font-size: 1.25rem;
                          font-weight: 700;
                          color: #d6007d;
                          font-family: 'Times New Roman', serif;
                        "
                      >
                        Đội Ngũ Quản Thư Chuyên Nghiệp
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Right image -->
                <div style="flex: 1 1 400px; min-width: 320px">
                  <img
                    src="../../assets/bookstore.jpg"
                    alt="BookVoyager"
                    class="img-fluid rounded hover-scale"
                  />
                </div>
              </div>
            </section>

            <!-- Dịch vụ -->
            <section class="custom-bg">
              <div class="container-xxl py-5">
                <div class="">
                  <div class="text-center mb-5">
                    <h5
                      class="section-title text-primary fw-bold text-uppercase"
                    >
                      Tại sao nên chọn chúng tôi ???
                    </h5>
                    <h4 class="fw-bold">
                      Khám phá các dịch vụ của chúng tôi - Mang đến cho bạn trải
                      nghiệm hoàn hảo từ A đến Z
                    </h4>
                  </div>

                  <div class="row g-4">
                    <div
                      class="col-lg-4 col-md-6"
                      v-for="(item, idx) in [
                        {
                          icon: 'fa-book-open',
                          title: 'Đầu sách chất lượng',
                          desc: 'Thư viện sở hữu kho sách phong phú, được tuyển chọn kỹ lưỡng với nhiều thể loại từ học thuật đến giải trí, đáp ứng mọi nhu cầu đọc của bạn.',
                          image: '../../src/assets/team-5.png',
                        },
                        {
                          icon: 'fa-headset',
                          title: 'Hỗ trợ tận tâm',
                          desc: 'Dịch vụ CSKH 24/7 – luôn lắng nghe và phục vụ bạn tốt nhất ở mọi lúc, mọi nơi.',
                          image: '../../src/assets/team-8.jpg',
                        },
                        {
                          icon: 'fa-shield-alt',
                          title: 'An toàn & Bảo mật',
                          desc: 'Chúng tôi cam kết cung cấp các dịch vụ an toàn và bảo mật, đảm bảo thông tin cá nhân của bạn được bảo vệ tốt nhất.',
                          image: '../../src/assets/team-9.jpg',
                        },
                      ]"
                      :key="idx"
                    >
                      <div class="service-card">
                        <div
                          class="service-img"
                          :style="{ backgroundImage: `url(${item.image})` }"
                        >
                          <div class="icon-badge">
                            <i :class="['fa', item.icon]"></i>
                          </div>
                        </div>
                        <div class="service-content p-4">
                          <h5 class="fw-bold mb-2">{{ item.title }}</h5>
                          <p class="" style="color: #000000ff">
                            {{ item.desc }}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Thống kê -->
            <div class="row mb-5">  
              
            </div>


            <!-- Hướng dẫn -->
            <div class="guide-section">
              
            </div>


          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

export default {
  name: "HomePage",
  components: {
    LoadingSpinner,
  },
  setup() {
    const loading = ref(false);
    const store = useStore();
    const totalBooks = computed(() => store.getters["book/allBooks"].length);
    const totalPublishers = computed(
      () => store.getters["publisher/allPublishers"].length
    );
    const totalAuthors = computed(
      () => store.getters["author/allAuthors"].length
    );
    const approvedBooks = computed(() => {
      return store.getters["borrow/borrowHistory"].filter(
        (item) => item.trangThai === "Đã duyệt"
      ).length;
    });

    onMounted(async () => {
      await Promise.all([
        store.dispatch("book/fetchBooks"),
        store.dispatch("publisher/fetchPublishers"),
        store.dispatch("borrow/fetchBorrowHistory"),
        store.dispatch("author/fetchAuthors"),
      ]);
    });

    // --- HERO SLIDER ---
    const slides = ref([
      {
        title: "Mỗi Trang Sách – Một Cuộc Phiêu Lưu",
        desc: "Bước vào mỗi trang sách là bước vào một thế giới mới, nơi thời gian và không gian dường như biến mất. Hãy để trí tưởng tượng và kiến thức dẫn lối bạn đến những chân trời chưa từng khám phá.",
        image: new URL("@/assets/slide1.png", import.meta.url).href,
        quote:
          "Mỗi cuốn sách mở ra một cánh cửa đến những trải nghiệm và cảm xúc mới.",
        info: [
          { icon: "fas fa-heart", text: "Cảm nhận & trưởng thành" },
          { icon: "fas fa-book-open", text: "Từ cổ điển đến hiện đại" },
          { icon: "fas fa-coffee", text: "Thưởng thức mỗi khoảnh khắc" },
          { icon: "fas fa-pen-nib", text: "Chia sẻ cảm nhận" },
        ],
      },
      {
        title: "Thư Viện Số Hiện Đại",
        desc: "Khám phá kho sách số khổng lồ với giao diện thân thiện, mượn sách dễ dàng và trải nghiệm mượt mà trên mọi thiết bị.",
        image: new URL("@/assets/slide2.png", import.meta.url).href,
        quote: "Đọc sách là trò chuyện bất tận với trí tuệ nhân loại.",
        info: [
          { icon: "fas fa-laptop", text: "Giao diện trực quan, dễ sử dụng" },
          { icon: "fas fa-book-reader", text: "Mượn sách nhanh chóng" },
          { icon: "fas fa-star", text: "Đánh giá & đề xuất sách hay" },
        ],
      },

      {
        title: "Khám Phá & Kết Nối Cùng Cộng Đồng",
        desc: "Tham gia cộng đồng độc giả, chia sẻ cảm nhận, giới thiệu sách hay và kết nối những tâm hồn yêu tri thức.",
        image: new URL("@/assets/slide3.png", import.meta.url).href,
        quote: "Mỗi cuốn sách là một cây cầu nối những tâm hồn ham học hỏi.",
        info: [
          { icon: "fas fa-comments", text: "Thảo luận & trao đổi ý tưởng" },
          { icon: "fas fa-heart", text: "Chia sẻ niềm đam mê đọc sách" },
          { icon: "fas fa-brain", text: "Mở rộng tri thức & hiểu biết" },
        ],
      },
    ]);

    const currentSlide = ref(0);

    const nextSlide = () => {
      currentSlide.value = (currentSlide.value + 1) % slides.value.length;
    };

    const prevSlide = () => {
      currentSlide.value =
        (currentSlide.value - 1 + slides.value.length) % slides.value.length;
    };

    // Tự động chạy slide mỗi 5s
    onMounted(() => {
      setInterval(() => {
        nextSlide();
      }, 4000);
    });

    return {
      loading,
      totalBooks,
      totalPublishers,
      approvedBooks,
      totalAuthors,
      slides,
      currentSlide,
      nextSlide,
      prevSlide,
    };
  },
};
</script>

<style scoped>
/* ===================== 🔹 HERO SLIDER 🔹 ===================== */

/* Toàn bộ hero chiếm full màn hình ngang */
.hero-section {
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  overflow: hidden;
  margin-top: -80px;
}

.hero-slider {
  position: relative;
  width: 100%;
  height: 800px;
  overflow: hidden;
}

.hero-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(1.03);
  transition: opacity 1.2s ease, transform 1.8s ease;
}

.hero-slide.active {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  position: relative;
  z-index: 2;
}

/* Bên ảnh */
.image-side {
  flex: 1;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: brightness(1.2);
  transition: transform 0.6s ease;
  background-size: 90%;
}

.image-side:hover {
  transform: scale(1.05);
}

/* Bên chữ */
.text-side {
  flex: 1;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  padding: 4rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.text-inner {
  max-width: 600px;
  animation: fadeIn 1.5s ease;
}

.text-side h1 {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 1rem;
}

.text-side .desc {
  font-size: 1.5rem;
  font-weight: 400;
  line-height: 1.7;
  margin-bottom: 2rem;
  color: #ffe45dff;
  font-family: "Pacifico", cursive; /* font viết tay */
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.text-side .desc:hover {
  transform: scale(1.03) rotate(-1deg);
}

/* Box quote */
.highlight-box {
  background: rgba(255, 255, 255, 0.08); /* nền mờ trong suốt */
  backdrop-filter: blur(8px); /* tạo hiệu ứng glass */
  -webkit-backdrop-filter: blur(8px); /* cho Safari */
  border-radius: 20px;
  padding: 1.5rem 2rem;
  margin-bottom: 2rem;
  position: relative;
  color: #ffffff;
  font-family: "Merriweather", serif;
  font-size: 1.4rem;
  line-height: 1.6;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.highlight-box:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5);
  background: rgba(255, 255, 255, 0.12);
}

.highlight-box .quote {
  margin: 0;
  font-style: italic;
  font-family: "Merriweather", serif;
  font-size: 1.45rem;
  line-height: 1.7;
  position: relative;
  padding-left: 1.2rem;
}

.highlight-box .quote {
  font-style: italic;
  font-family: "Merriweather", serif;
  font-size: 1.6rem;
  line-height: 1.7;
  color: #ffffff;
  display: inline; /* hoặc block tuỳ layout */
}

.highlight-box .quote::before {
  content: "“"; /* dấu mở */
  color: #00c4ff;
  font-size: 1.6rem; /* cùng size với text */
  margin-right: 0.2rem;
}

.highlight-box .quote::after {
  content: "”"; /* dấu đóng */
  color: #00c4ff;
  font-size: 1.6rem; /* cùng size với text */
  margin-left: 0.2rem;
}

.highlight-box i {
  display: none;
}

/* Info items */

.extra-info {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  justify-content: center;
  align-items: center;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #f5f5f5;
  font-size: 1.05rem;
  background: rgba(255, 255, 255, 0.08);
  padding: 0.6rem 1rem;
  border-radius: 8px;
  transition: background 0.3s ease;
}

.info-item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.info-item i {
  color: #00c4ff;
}

/* Overlay mờ */
.overlay {
  position: absolute;
  inset: 0;
  background: transparent;
  z-index: 1;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Nút chuyển slide */

.hero-slider {
  position: relative;
}

.slide-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  z-index: 10;
  font-size: 1.5rem;
  border-radius: 50%;
}

.slide-btn.prev {
  left: 1rem;
}

.slide-btn.next {
  right: 1rem;
}

.slide-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}

/* ===================== 🔹 GIỚI THIỆU 🔹 ===================== */

.hover-scale {
  width: 100%;
  border-radius: 25px;
  box-shadow: 0 16px 32px rgba(214, 0, 125, 0.25);
  object-fit: cover;
  transition: transform 0.3s ease;
}

.hover-scale:hover {
  transform: scale(1.03);
}

/* ===================== 🔹 DỊCH VỤ 🔹 ===================== */

.custom-bg {
  background: rgba(226, 247, 255, 0.67);
  backdrop-filter: blur(6px);
  border-radius: 20px;
  padding: 8px 0;
}

.service-card {
  background: rgba(255, 255, 255, 0.7);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.12);
}

.service-img {
  height: 200px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.icon-badge {
  position: absolute;
  bottom: -24px;
  left: 20px;
  background-color: #ffffff;
  border-radius: 50%;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-size: 1.5rem;
  color: rgb(21, 132, 250);
  z-index: 2;
}

.service-content {
  padding-top: 40px;
}

.service-content h5 {
  color: rgba(11, 43, 220, 1);
}

/* ===================== 🔹 THỐNG KÊ & CHỨC NĂNG 🔹 ===================== */

.card {
  background: white;
  border-radius: 12px;
  border: 1px solid #a4d1e5ff;
  box-shadow: 0 4px 12px rgba(79, 195, 247, 0.06);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(79, 195, 247, 0.25);
}

.card-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.card-text {
  font-size: 1.15rem;
  color: #000000ff;
  font-family: "Times New Roman", Times, serif;
}

.guide-section .card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #0223deff;
  font-family: "Times New Roman", Times, serif;
}

.cnctv {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.4;
  color: #ffffff;
  text-shadow: 0 0 10px #000ed3ff, 0 0 25px #000;
  margin-bottom: 4rem;
}

.guide-section .fas {
  margin-right: 8px;
}

/* ===================== 🔹 MÀU & TEXT 🔹 ===================== */

.text-danger {
  color: #dc3545 !important;
}

.text-warning {
  color: #f8d009ff !important;
}

.text-success {
  color: #198754 !important;
}

.text-primary {
  color: #0426ffff !important;
}
</style>
