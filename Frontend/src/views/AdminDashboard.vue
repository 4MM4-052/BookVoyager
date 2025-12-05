<template>
  <div class="admin-dashboard">
    <nav class="navbar navbar-expand-lg glass-navbar shadow-lg rounded-bottom ">
      <div class="container">
        <a
          class="navbar-brand fw-bold neon-text"
          href="#"
          @click.prevent="currentComponent = 'AdminHomePage'"
        >
          <i class="fas fa-book-reader me-2"></i> LibraryManager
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
          <ul class="navbar-nav me-auto">
            <li class="nav-item" v-for="(item, index) in navItems" :key="index">
              <a
                class="nav-link text-white"
                :class="{ active: currentComponent === item.component }"
                :style="item.style"
                @click.prevent="currentComponent = item.component"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item me-3">
              <span class="nav-link text-white fs-6">
               👤 Xin Chào, {{ currentUser?.hoTenNV || "Nhân viên" }}
              </span>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white fs-6" href="#" @click="handleLogout"
                >🔓 Đăng Xuất</a
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <component :is="currentComponent"></component>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import BookManagement from "@/components/admin/BookManagement.vue";
import PublisherManagement from "@/components/admin/PublisherManagement.vue";
import StaffManagement from "@/components/admin/StaffManagement.vue";
import ReaderManagement from "@/components/admin/ReaderManagement.vue";
import BorrowManagement from "@/components/admin/BorrowManagement.vue";
import AuthorManagement from "@/components/admin/AuthorManagement.vue";
import AdminHomePage from "@/components/admin/AdminHomePage.vue";
import OverdueBook from "@/components/admin/OverdueBook.vue";

const navItems = [
  { label: "Quản Lý Sách", component: "BookManagement", style: 'font-size: 16px' },
  { label: "Quản Lý NXB", component: "PublisherManagement", style: 'font-size: 16px' },
  { label: "Quản Lý Tác Giả", component: "AuthorManagement", style: 'font-size: 16px' },
  { label: "Quản Lý Nhân Viên", component: "StaffManagement", style: 'font-size: 16px' },
  { label: "Quản Lý Độc Giả", component: "ReaderManagement", style: 'font-size: 16px' },
  { label: "Quản Lý Mượn Sách", component: "BorrowManagement", style: 'font-size: 16px' },
];

export default {
  name: "AdminDashboard",
  components: {
    BookManagement,
    PublisherManagement,
    StaffManagement,
    ReaderManagement,
    BorrowManagement,
    AuthorManagement,
    AdminHomePage,
    OverdueBook,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const currentComponent = ref(
      localStorage.getItem("adminCurrentComponent") || "AdminHomePage"
    );

    watch(currentComponent, (newValue) => {
      localStorage.setItem("adminCurrentComponent", newValue);
    });

    const currentUser = computed(() => store.getters["auth/currentUser"]);

    const handleLogout = async () => {
      await store.dispatch("auth/logout");
      localStorage.removeItem("adminCurrentComponent");
      router.push("/login");
    };

    return {
      currentComponent,
      currentUser,
      handleLogout,
      navItems,
    };
  },
};
</script>

<style scoped>
.glass-navbar {
  background: rgba(0, 0, 0, 0.84) !important;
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
  text-shadow: 
    0 0 6px rgba(0, 0, 0, 0.8), 
    0 0 12px rgba(148, 251, 255, 1),
    0 0 20px rgba(0, 26, 255, 1);
}

.neon-text:hover,
.neon-text:focus,
.neon-text:active {
  color: #85e7ffff;
  text-shadow: 
    0 0 6px rgba(0, 0, 0, 0.8), 
    0 0 12px rgba(255, 255, 255, 1),
    0 0 18px rgba(0, 38, 255, 1);
  transition: color 0.3s ease, text-shadow 0.3s ease;
}

.nav-item:not(:last-child) {
  border-right: 1px solid rgba(255, 255, 255, 0.27);
  margin-right: 5px;
  padding-right: 5px;
}
.nav-link {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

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

.nav-button:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: perspective(1000px) translateZ(8px);
  box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2);
}

.nav-link.active {
  font-weight: bold;
  border-bottom: 2px solid #00f2ff;
}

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
</style>
