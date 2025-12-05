<template>
  <div class="login-background">
    <div class="login-box">
      <!-- Hình ảnh bên trái -->
      <div class="login-left">
        <div class="image-wrapper">
          <img src="../../assets/loginadmin.png" class="login-image" />
        </div>
      </div>

      <!-- Form đăng nhập -->
      <div class="login-right">
        <LoadingSpinner :show="loading" />

        <div class="login-title">
          <h1>Chào Mừng Trở Lại Trang Admin</h1>
          <p>Đăng nhập để truy cập tài khoản của bạn</p>
        </div>

        <!-- Chọn loại người dùng (chỉ có Nhân viên) -->
        <div class="user-type-tabs">
          <button
            class="tab-button"
            :class="{ active: userType === 'staff' }"
            @click="userType = 'staff'"
          >
            Nhân Viên
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" novalidate class="login-form">
          <!-- Thông báo lỗi chung -->
          <div v-if="error" class="alert alert-error">
            {{ error }}
            <button type="button" class="alert-close" @click="clearError">×</button>
          </div>

          <!-- Trường MSNV -->
          <div class="form-group" v-if="userType === 'staff'">
            <label>MSNV <span class="required">*</span></label>
            <input
              v-model="credentials.MSNV"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.MSNV }"
              placeholder="Nhập MSNV"
              required
              @input="validateField('MSNV')"
            />
            <div class="error-message" v-if="errors.MSNV">{{ errors.MSNV }}</div>
          </div>

          <!-- Mật khẩu -->
          <div class="form-group password-group">
            <label>Mật khẩu <span class="required">*</span></label>
            <div class="password-input-wrapper">
              <input
                v-model="credentials.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-control"
                :class="{ 'is-invalid': errors.password }"
                placeholder="Nhập mật khẩu"
                required
                @input="validateField('password')"
              />
              <button type="button" class="password-toggle" @click="togglePasswordVisibility">
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div class="error-message" v-if="errors.password">{{ errors.password }}</div>
          </div>

    

          <!-- Nút Đăng nhập -->
          <button type="submit" class="btn-login" :disabled="loading">
            {{ loading ? "Đang xử lý..." : "Đăng nhập" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>


<script>
import { ref, computed } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showError } from "@/utils/notifications";

export default {
  name: "LoginAdminForm",
  components: { LoadingSpinner },
  setup() {
    const store = useStore();
    const router = useRouter();

    const userType = ref("staff");
    const credentials = ref({
      MSNV: "",
      password: "",
    });

    const errors = ref({});
    const showPassword = ref(false);

    const loading = computed(() => store.state.auth.loading);
    const error = computed(() => store.state.auth.error);

    const validateField = (field) => {
      const newErrors = { ...errors.value };

      if (field === "MSNV") {
        if (!credentials.value.MSNV) {
          newErrors.MSNV = "MSNV là bắt buộc";
        } else {
          delete newErrors.MSNV;
        }
      }

      if (field === "password") {
        if (!credentials.value.password) {
          newErrors.password = "Mật khẩu là bắt buộc";
        } else if (credentials.value.password.length < 5) {
          newErrors.password = "Mật khẩu phải có ít nhất 5 ký tự";
        } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(credentials.value.password)) {
          newErrors.password = "Mật khẩu phải chứa cả chữ và số";
        } else {
          delete newErrors.password;
        }
      }

      errors.value = newErrors;
    };

    const validateForm = () => {
      validateField("MSNV");
      validateField("password");
      return Object.keys(errors.value).length === 0;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;

      try {
        await store.dispatch("auth/loginStaff", {
          MSNV: credentials.value.MSNV,
          password: credentials.value.password,
        });
        router.push("/admin");
      } catch (err) {
        showError(err);
      }
    };

    const clearError = () => {
      store.commit("auth/SET_ERROR", null);
    };

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    return {
      userType,
      credentials,
      loading,
      error,
      errors,
      showPassword,
      togglePasswordVisibility,
      handleSubmit,
      clearError,
      validateField,
    };
  },
};
</script>




<style scoped>
* {
  box-sizing: border-box;
}

.login-background {
  min-height: 100vh;
  background-image: url('../../assets/nen.jpg');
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

.login-box {
  display: flex;
  width: 100%;
  max-width: 1200px;
  height: 670px;
  border-radius: 20px;
  overflow: hidden;

  /* 💠 Làm hiệu ứng nổi */
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
}

/* Bên trái: ví dụ để ảnh hoặc slogan */
.login-left {
  flex: 1;
  background: rgba(112, 210, 255, 0.37);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-right: 1px solid rgba(255, 255, 255, 0.78);

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;

  color: #fff;
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
   
  background-size: cover;
  background-position: center;
}

/* Bên phải: form đăng nhập */
.login-right {
  flex: 1;
  padding: 40px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  background: rgba(255, 255, 255, 0.34);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  position: relative;

  color: #1a237e;
}



.image-wrapper {
  max-width: 80%;
  transform: scale(1.9); /* 👈 phóng to 20% */
}

.login-image {
  width: 80%;
  height: auto;
  object-fit: contain;
}



.login-title {
  text-align: center;
  margin-bottom: 20px;
}

.login-title h1 {
  font-size: 2.17rem;
  font-weight: 600;
  color: #2200ffff;
  margin-bottom: 8px;
  font-family: "Times New Roman", Times, serif;
}

.login-title p {
  font-size: 1.4rem;
  color: #000000ff;
  font-weight: 400;
  margin-bottom: 5px;
  font-family: "Times New Roman", Times, serif;
}

.user-type-tabs {
  display: flex;
  margin-bottom: 20px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #cfd8dc;
}

.tab-button {
  flex: 1;
  padding: 10px 16px;
  border: none;
  background: #f5f5f5;
  color: #000000ff;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: "Times New Roman", Times, serif;
}

.tab-button.active {
  background: #0f2bffe2;
  color: white;
}

.tab-button:hover:not(.active) {
  background: #a6ecffa7;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 1.2rem;
  font-weight: 500;
  color: #000000ff;
  margin-bottom: 4px;
  font-family: "Times New Roman", Times, serif;
}

.required {
  color: #f44336;
}

.form-control {
  padding: 10px 12px;
  border: 1px solid #cfd8dc;
  border-radius: 8px;
  font-size: 1.1rem;
  transition: border-color 0.2s ease;
  background: #fafafa;
  color: #37474f;
  font-family: "Times New Roman", Times, serif;
}

.form-control:focus {
  outline: none;
  border-color: #4fc3f7;
  background: white;
  box-shadow: 0 0 0 2px rgba(79, 195, 247, 0.1);
}

.form-control.is-invalid {
  border-color: #f44336;
  background: #ffebee;
}

.form-control::placeholder {
  color: #a0aec0;
}

.password-group {
  position: relative;
}

.password-input-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #78909c;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: #4fc3f7;
}

.error-message {
  font-size: 1.2rem;
  color: #f44336;
  margin-top: 4px;
}

.alert {
  padding: 15px 20px;
  border-radius: 10px;
  font-weight: 500;
  margin-bottom: 10px;
  border: none;
  position: relative;
}

.alert-error {
  background: #ffebee;
  color: #c62828;
  border-left: 4px solid #ef5350;
}

.alert-close {
  position: absolute;
  right: 15px;
  top: 15px;
  border: none;
  background: transparent;
  color: #c62828;
  font-size: 1.2rem;
  cursor: pointer;
  font-weight: bold;
}

.btn-login {
  background: linear-gradient(135deg, #db70eaff 0%, #003cffdc 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1.3rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 8px;
  box-shadow: 0 2px 8px rgba(79, 195, 247, 0.3);
  width: 100%;
  font-family: "Times New Roman", Times, serif;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(79, 195, 247, 0.4);
}

.btn-login:active {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.register-link {
  text-align: center;
  margin-top: 20px;
  color: #070707ff;
  font-size: 1.2rem;
  font-family: "Times New Roman", Times, serif;
}

.register-link a {
  color: #c107bbff;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.4rem;
  font-family: "Times New Roman", Times, serif;
}

.register-link a:hover {
  color: #222dffff;
}


/* quên mật khẩu */
.quenmatkhau-container {
  text-align: right;
}

.quenmatkhau {
  color: #3300ffff; /* hoặc màu bạn muốn */
  text-decoration: none;
  font-size: 1.2rem;
  font-family: "Times New Roman", Times, serif;
  font-weight: bold;
}
.quenmatkhau:hover {
  color: #a800b8ff; /* hoặc màu bạn muốn */
  text-decoration: none;
  font-size: 1.2rem;
  font-family: "Times New Roman", Times, serif;
  font-weight: bold;
}
</style>
