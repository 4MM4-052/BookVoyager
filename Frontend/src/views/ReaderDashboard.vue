<template>
  <div class="reader-dashboard">
    <nav class="navbar navbar-expand-lg glass-navbar shadow-lg rounded-bottom">
      <div class="container py-2">
        <a
          class="navbar-brand fw-bold neon-text"
          href="#"
          @click.prevent="currentComponent = 'HomePage'"
        >
          <i class="fas fa-book-reader me-2"></i> BookVoyager
        </a>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <!-- LEFT LINKS -->
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a
                class="nav-link nav-button"
                :class="{ active: currentComponent === 'BookList' }"
                @click="currentComponent = 'BookList'"
                >📚 Sách</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link nav-button"
                :class="{ active: currentComponent === 'PublisherList' }"
                @click="currentComponent = 'PublisherList'"
                >🏢 Nhà xuất bản</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link nav-button"
                :class="{ active: currentComponent === 'AuthorList' }"
                @click="currentComponent = 'AuthorList'"
                >✍️ Tác giả</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link nav-button"
                :class="{ active: currentComponent === 'BorrowHistory' }"
                @click="currentComponent = 'BorrowHistory'"
                >📜 Lịch sử mượn</a
              >
            </li>

            <li class="nav-item">
              <a
                class="nav-link nav-button"
                :class="{ active: currentComponent === 'LienHeContact' }"
                @click="currentComponent = 'LienHeContact'"
                >💬 Liên hệ</a
              >
            </li>
          </ul>

          <!-- RIGHT INFO -->
          <ul class="navbar-nav">
            <li class="nav-item me-3">
              <span
                class="nav-link nav-button text-light fw-semibold"
                style="cursor: pointer"
                @click="currentComponent = 'UserProfile'"
              >
                👤 {{ currentUser?.hoLot }} {{ currentUser?.ten || "Độc giả" }}
              </span>
            </li>
            <li class="nav-item">
              <a
                class="nav-link nav-button text-danger fw-bold"
                href="#"
                @click="handleLogout"
              >
                🔓 Đăng xuất
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <component :is="currentComponent"></component>
    </div>
  </div>

  <footer class="footer text-light py-5 mt-5">
    <div class="container">
      <div class="row">
        <!-- Giới thiệu -->
        <div class="col-md-4 mb-4">
          <h4 class="text-uppercase mb-3">📚 Về chúng tôi</h4>
          <p class="footer-text">
            Tri thức không chỉ là ánh sáng – mà là mê cung của những bí ẩn đang
            chờ được giải mã. <br />
            Chào mừng đến với Thế Giới Sách – nơi bạn không chỉ đọc sách, mà
            bước vào chiều sâu của tư duy và khám phá.
          </p>
        </div>

        <div class="col-md-4 mb-4">
          <h4 class="footer-title text-uppercase mb-3">🔗 Liên kết nhanh</h4>
          <ul class="footer-links list-unstyled">
            <li>
              <a href="#" @click.prevent="navigateTo('BookList')"
                >📖 Danh sách sách</a
              >
            </li>
            <li>
              <a href="#" @click.prevent="navigateTo('PublisherList')"
                >🏢 Nhà xuất bản</a
              >
            </li>
            <li>
              <a href="#" @click.prevent="navigateTo('AuthorList')"
                >✍️ Tác giả</a
              >
            </li>
            <li>
              <a href="#" @click.prevent="navigateTo('BorrowHistory')"
                >📜 Lịch sử mượn</a
              >
            </li>
                        <li>
              <a href="#" @click.prevent="navigateTo('LienHeContact')"
                >💬 Liên hệ</a
              >
            </li>
          </ul>
        </div>

        <!-- Liên hệ -->
        <div class="col-md-4 mb-4">
          <h4 class="text-uppercase mb-3">📬 Liên hệ</h4>
          <ul class="list-unstyled footer-text">
            <li><i class="fas fa-map-marker-alt me-2"></i> Đại học Cần Thơ</li>
            <li><i class="fas fa-phone me-2"></i> 0966 982 676</li>
            <li>
              <i class="fas fa-envelope me-2"></i>
              uyenb2207576@student.ctu.edu.vn
            </li>
          </ul>
          <div class="social-links mt-3">
            <a href="#" class="text-light me-3"
              ><i class="fab fa-facebook-f"></i
            ></a>
            <a href="#" class="text-light me-3"
              ><i class="fab fa-twitter"></i
            ></a>
            <a href="#" class="text-light me-3"
              ><i class="fab fa-instagram"></i
            ></a>
          </div>
        </div>
      </div>

      <hr class="border-light" />

      <div class="text-center footer-text">
        © B2207576 - {{ currentYear }} | Hệ thống Quản lý Thư viện. All rights
        reserved.
      </div>
    </div>
  </footer>
</template>

<script>
import { ref, computed, onMounted, watch } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import HomePage from "@/components/reader/HomePage.vue";
import BookList from "@/components/reader/BookList.vue";
import PublisherList from "@/components/reader/PublisherList.vue";
import AuthorList from "@/components/reader/AuthorList.vue";
import BorrowHistory from "@/components/reader/BorrowHistory.vue";
import LienHeContact from "@/components/reader/LienHeContact.vue";
import UserProfile from "@/components/reader/UserProfile.vue";

export default {
  name: "ReaderDashboard",
  components: {
    HomePage,
    BookList,
    PublisherList,
    AuthorList,
    BorrowHistory,
    LienHeContact,
    UserProfile,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const currentComponent = ref(
      localStorage.getItem("readerCurrentComponent") || "HomePage"
    );
    const currentYear = computed(() => new Date().getFullYear());

    watch(currentComponent, (newValue) => {
      localStorage.setItem("readerCurrentComponent", newValue);
    });

    const currentUser = computed(() => store.getters["auth/currentUser"]);

    const handleLogout = async () => {
      await store.dispatch("auth/logout");
      localStorage.removeItem("readerCurrentComponent");
      router.push("/login");
    };
    const navigateTo = (componentName) => {
      currentComponent.value = componentName;
    };

    return {
      currentComponent,
      currentUser,
      handleLogout,
      currentYear,
      navigateTo,
    };
  },
};
</script>

<style scoped>
/* Glassmorphism nền đen */
.glass-navbar {
  background: rgba(0, 0, 0, 0.84) !important; /* đen trong suốt */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0 0 20px 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
  animation: fadeIn 0.5s ease-out;
  color: white;
}

.neon-text {
  color: #c6f4fbff; /* Hồng nhạt hoặc bạn có thể chọn #ffffffff để trắng */
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.8), 0 0 12px rgba(148, 251, 255, 1),
    0 0 20px rgba(0, 26, 255, 1);
}

.neon-text:hover,
.neon-text:focus,
.neon-text:active {
  color: #85e7ffff;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.8), 0 0 12px rgba(255, 255, 255, 1),
    0 0 18px rgba(1, 31, 206, 1);
  transition: color 0.3s ease, text-shadow 0.3s ease;
}

/* Hiệu ứng xuất hiện */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Brand phát sáng */
.glowing-text {
  color: #ffffff;
  text-shadow: 0 0 5px #00f2ff, 0 0 15px #00f2ff;
}

/* Nút nav - 3D đều */
.nav-button {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  padding: 8px 16px;
  margin: 4px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(255, 255, 255, 0.1);
  transform: perspective(1000px) translateZ(0);
  color: white !important;
}

/* Hover nổi khối */
.nav-button:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: perspective(1000px) translateZ(8px);
  box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2);
}

/* Active link */
.nav-link.active {
  font-weight: bold;
  border-bottom: 2px solid #00f2ff;
}



.footer {
  padding: 15px 0;
  color: #ffffff;
  background-color: rgba(0, 0, 0, 0.85); /* nền đen trong suốt */
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.3); /* đổ bóng tự nhiên hơn */
  font-size: 1.2rem;
}

.footer-text {
  font-size: 1.1rem;
  line-height: 1.6;
  opacity: 0.85;
  font-family: "Times New Roman", Times, serif;
}

.footer h4 {
  color: #00ddffff;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 15px;
  font-family: "Times New Roman", Times, serif;
}

.footer ul li {
  margin-bottom: 10px;
}

.footer a {
  color: #6c757d;
  text-decoration: none;
  transition: color 0.3s;
}

.footer a:hover {
  color: #0d6efd;
}

.footer-links li {
  margin-bottom: 0.8rem;
}

.footer-links a {
  color: #ecf0f1;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  font-family: "Times New Roman", Times, serif;
  font-size: 1.04rem;
  padding-left: 67px;
}
.footer-links a:hover {
  color: #f39c12;
  font-size: 1.06rem;
  font-family: "Times New Roman", Times, serif;
}

.social-links a {
  display: inline-block;
  width: 30px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 50%;
  background-color: #0d6efd;
  color: white !important;
  transition: transform 0.3s, background-color 0.3s;
}

.social-links a:hover {
  transform: translateY(-3px);
  background-color: #0b5ed7;
}
.social-links span:hover {
  transform: translateY(-3px);
  background-color: #0b5ed7;
}

.footer hr {
  margin: 20px 0;
  border-color: rgba(108, 117, 125, 0.2);
}

.footer i {
  width: 16px;
}

.footer .row > [class*="col-"] {
  padding-top: 0;
  padding-bottom: 10px;
}

.footer .mb-4 {
  margin-bottom: 1rem !important;
}
</style>
