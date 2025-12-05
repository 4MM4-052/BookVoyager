<!-- frontend/src/App.vue -->
<template>
  <div class="app-container">
   
      <!-- Component hiển thị toast thông báo (nằm cố định toàn app) -->
      <Toast />

      <!-- Hiển thị component theo route hiện tại -->
      <router-view></router-view>
    
  </div>
</template>

<script>
// Import Toast component để hiển thị thông báo toàn cục
import Toast from "@/components/Toast.vue";

export default {
  name: "App", // Tên component gốc
  components: {
    Toast, // Đăng ký component Toast để dùng trong template
  },
};
</script>

<style>
/* Import CSS của Bootstrap và Font Awesome */
@import "bootstrap/dist/css/bootstrap.min.css";
@import "@fortawesome/fontawesome-free/css/all.min.css";


.app-container {
  position: relative;
  min-height: 100vh;
  background-image: url('@/assets/nen.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  overflow: hidden;
}

.app-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.2); /* Lớp nền tối trong suốt */
  z-index: 1;
}

.app-container > * {
  position: relative;
  z-index: 2; /* Đặt nội dung trên lớp overlay */
}


</style>
