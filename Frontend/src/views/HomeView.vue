<template>
  <div class="home-background">
    <div class="home-container">
      <!-- Left side - Content -->
      <div class="home-left">
        <div class="home-content">
          <div class="home-title">
            <h1>Thư Viện Sách BookVoyager</h1>
            <p class="home-subtitle">
              Chào mừng đến với hệ thống quản lý thư viện trực tuyến và đăng ký mượn sách
            </p>
          </div>
          <div class="home-description">
            <p>
              Khám phá kho tàng tri thức phong phú với hàng ngàn đầu sách đa
              dạng. Đăng nhập tài khoản để dễ dàng tìm kiếm, mượn và quản lý
              sách yêu thích của bạn.
            </p>
          </div>
          <div class="home-actions">
            <router-link to="/login" class="btn-secondary">
              <i class="fas fa-user"></i>
              Đăng nhập
            </router-link>
            <router-link to="/register" class="btn-secondary">
              <i class="fas fa-user-plus"></i>
              Đăng ký
            </router-link>
          </div>
        </div>
      </div>
      <!-- Right side - Image/Illustration -->
      <div class="home-right">
        <div class="image-wrapper">
          <img src="../assets/nen1.png" class="home-image" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HomeView",
};
</script>



<style scoped>
* {
  box-sizing: border-box;
}
.home-background {
  min-height: 100vh;
  background-image: url('../assets/nen.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  padding: 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
  overflow: hidden;
}

.home-container {
  display: flex;
  width: 100%;
  max-width: 1200px;
  min-height: 570px;

  /* 👇 Nền trong suốt có blur */
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);

  /* 👇 Bóng đổ tạo chiều sâu */
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.25);

  border-radius: 28px;
  overflow: hidden;
  position: relative;
  z-index: 1;
}


.home-left {
  flex: 1;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: rgba(255, 255, 255, 0.41);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-right: 1px solid rgba(255, 255, 255, 0.67);
}

.home-right {
  flex: 1;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(112, 210, 255, 0.39);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-left: 1px solid rgba(255, 255, 255, 0.64);
}

.home-content {
  max-width: 500px;
}
.home-title {
  margin-bottom: 40px;
}
.home-title h1 {
  font-size: 2.3rem;
  font-weight: 700;
  color: #001dfaff;
  margin-bottom: 15px;
  line-height: 1.2;
  background: linear-gradient(135deg, #e10c9dff 0%, #0e2ee0ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-align: center;
  font-family: 'Pacifico', cursive;
}

.home-subtitle {
  font-size: 1.6rem;
  color: #ffe135f1; /* màu vàng nâu nhạt */
  font-weight: 400;
  margin: 0;
  text-align: center;
  font-family: "Times New Roman", Times, serif;

  /* 👇 Thêm viền đen bằng text-shadow */
  text-shadow:
    -2px -1px 0 #000,
     1px -2px 0 #000,
    -2px  1px 0 #000,
     1px  2px 0 #000;
}

.home-description {
  margin-bottom: 35px;
}
.home-description p {
  font-size: 1.3rem;
  color: #000;
  line-height: 1.6;
  margin: 0;
  font-family: "Times New Roman", Times, serif;
  text-align: center;
}
.home-actions {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;

  justify-content: center; /* 👈 căn giữa ngang */
  align-items: center;     /* 👈 (tùy chọn) căn giữa theo chiều dọc nếu cần */
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #6587d6ff 0%, #29b6f6 100%);
  color: white;
}
.btn-primary:hover {
  transform: translateY(-2px);
  color: white;
}
.btn-secondary {
  background: transparent;
  color: #0008ffff;
  border: 2px solid #0318ffff;
  font-size: 1.2rem;
  font-family: "Times New Roman", Times, serif;
}
.btn-secondary:hover {
  background: #002afcbb;
  color: white;
  transform: translateY(-2px);
}


.image-wrapper {
  max-width: 85%;
  z-index: 2;
  position: relative;
}
.home-image {
  width: 100%;
  height: auto;
  object-fit: contain;
  transform: scale(1.6); /* 👈 phóng to 20% */
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.1));
}

</style>
