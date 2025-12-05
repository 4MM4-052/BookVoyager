<template>
  <div>
    <!-- Main Content -->
    <div>
      <!-- Contact Info -->
      <section class="container py-5">
        <div class="row g-4 text-center">
          <div class="col-md-4">
            <div class="card contact-card h-100 shadow-sm">
              <div class="card-body">
                <i class="fa-solid fa-phone-volume fa-3x text-primary mb-4"></i>
                <h5 class="fw-semibold mb-2">Tư vấn trực tuyến</h5>
                <p class="text-muted fs-6">book_call@gmail.com</p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card contact-card h-100 shadow-sm">
              <div class="card-body">
                <i class="fa-solid fa-circle-info fa-3x text-primary mb-4"></i>
                <h5 class="fw-semibold mb-2">Thông tin chung</h5>
                <p class="text-muted fs-6">book_library@gmail.com</p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card contact-card h-100 shadow-sm">
              <div class="card-body">
                <i class="fa-solid fa-headset fa-3x text-primary mb-4"></i>
                <h5 class="fw-semibold mb-2">Hỗ trợ kỹ thuật</h5>
                <p class="text-muted fs-6">book_support@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Form & Map -->
      <section class="container pb-5">
        <div class="row g-5 align-items-start">
          <!-- Map -->
          <div class="col-lg-6">
            <div class="rounded shadow-sm overflow-hidden map-container">
              <iframe
                class="w-100"
                style="height: 540px;"
                src="https://www.google.com/maps/d/embed?mid=1pDZw3Zg4-PK37_P6xcM3w2ClZeXMqaI&ehbc=2E312F"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <!-- Form -->
          <div class="col-lg-6">
            <div class="p-5 rounded shadow-sm form-container">
              <h4 class="form-title-icon">
                <i class="fa-solid fa-comment-dots me-2 text-primary"></i> Liên Hệ Nhân Viên Hỗ Trợ 
              </h4>
              <form @submit.prevent="onSubmit" novalidate>
                <!-- Name -->
                <div class="form-floating mb-3">
                  <input
                    type="text"
                    id="name"
                    class="form-control"
                    placeholder="Tên của bạn"
                    v-model="form.name"
                    :class="{ 'is-invalid': errors.name }"
                    required
                  />
                  <label for="name">Tên của bạn</label>
                  <div class="invalid-feedback">{{ errors.name }}</div>
                </div>

                <!-- Email -->
                <div class="form-floating mb-3">
                  <input
                    type="email"
                    id="email"
                    class="form-control"
                    placeholder="Email của bạn"
                    v-model="form.email"
                    :class="{ 'is-invalid': errors.email }"
                    required
                  />
                  <label for="email">Email của bạn</label>
                  <div class="invalid-feedback">{{ errors.email }}</div>
                </div>

                <!-- Subject -->
                <div class="form-floating mb-3">
                  <input
                    type="text"
                    id="subject"
                    class="form-control"
                    placeholder="Chủ đề"
                    v-model="form.subject"
                    :class="{ 'is-invalid': errors.subject }"
                    required
                  />
                  <label for="subject">Chủ đề</label>
                  <div class="invalid-feedback">{{ errors.subject }}</div>
                </div>

                <!-- Message -->
                <div class="form-floating mb-4">
                  <textarea
                    id="message"
                    class="form-control"
                    placeholder="Tin nhắn"
                    style="height: 150px; padding-top: 1.5rem; padding-bottom: 1rem;"
                    v-model="form.message"
                    :class="{ 'is-invalid': errors.message }"
                    required
                  ></textarea>
                  <label for="message">Tin nhắn</label>
                  <div class="invalid-feedback">{{ errors.message }}</div>
                </div>


                <!-- Submit Button -->
                <button
                  type="submit"
                  class="custom-submit-button d-flex justify-content-center align-items-center"
                  :disabled="isLoading"
                  @mouseenter="hover = true"
                  @mouseleave="hover = false"
                >
                  <span
                    v-if="isLoading"
                    class="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Gửi tin nhắn
                </button>
              </form>

              <!-- Alert -->
              <div
                v-if="alert.open"
                class="alert mt-4 d-flex justify-content-between align-items-center"
                :class="alert.severity === 'success' ? 'alert-success' : 'alert-danger'"
              >
                <span>{{ alert.message }}</span>
                <button type="button" class="btn-close" @click="closeAlert"></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>



<style scoped>
/* Header gradient background */
.header-clean {
  background-color: #f9fafb; /* nền rất nhẹ, gần như trắng */
  color: #212529; /* màu chữ đen xám dễ đọc, không quá đậm */
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header-clean h1 {
  font-weight: 700;
  font-size: 2.8rem;
  letter-spacing: -0.02em;
}

.header-clean p {
  font-weight: 400;
  color: #6c757d; /* chữ màu xám nhạt */
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}


/* Contact Cards */
.contact-card {
  border: none;
  border-radius: 16px;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  cursor: default;
  background-color: #ffffffcf;
   border: 1.5px solid rgba(13, 35, 233, 0.6);
}
.contact-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(37, 117, 252, 0.2);
}

/* Icons */
.contact-card i {
  transition: color 0.3s ease;
}
.contact-card:hover i {
  color: #6a11cb;
}

/* Form inputs */
.form-control {
  border-radius: 12px;
  border: 1.5px solid #ced4da;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.form-control:focus {
  border-color: #2575fc;
  box-shadow: 0 0 10px rgba(37, 117, 252, 0.5);
}

/* Fix textarea in floating label */
.form-floating > textarea.form-control {
  font-size: 1.1rem; /* hoặc 16px */
  height: 150px;
  padding-top: 1.5rem;
  padding-bottom: 1rem;
}

.form-container {
  background-color: #ffffffcf;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(37, 117, 252, 0.15);
  border: 1.5px solid rgba(13, 35, 233, 0.6);
}

.form-title-icon {
  font-size: 1.8rem;
  font-weight: 700;
  color: #2575fc;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
}
.form-title-icon i {
  font-size: 1.4em;
  color: #6a11cb;
}



/* Submit button */
.custom-submit-button {
  width: 100%;
  padding: 16px 0;
  font-weight: 700;
  font-size: 18px;
  color: #fff;
  background: linear-gradient(135deg, #2575fc, #6a11cb);
  border: none;
  border-radius: 50px;
  box-shadow: 0 10px 20px rgba(37, 117, 252, 0.4);
  transition: all 0.3s ease;
  cursor: pointer;
  user-select: none;
}
.custom-submit-button:hover:not(:disabled) {
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  box-shadow: 0 15px 30px rgba(37, 117, 252, 0.6);
  transform: scale(1.07);
}
.custom-submit-button:disabled {
  background: linear-gradient(135deg, #2575fc, #6a11cb);
  opacity: 0.7;
  cursor: not-allowed;
  box-shadow: none;
}


/* Map container with subtle shadow */
.map-container iframe {
  border-radius: 16px;
  min-height: 400px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

/* Alert styling */
.alert {
  border-radius: 12px;
  font-weight: 600;
  font-size: 17px;
  padding: 12px 20px;
  border: 2px solid transparent; /* Thêm viền cơ bản */
}

/* Viền theo loại thông báo */
.alert-success {
  border-color: #004d29ff; /* Màu xanh cho thành công */
}

.alert-danger {
  border-color: #dc3545; /* Màu đỏ cho lỗi */
}



</style>




<script>
import { ref, reactive, computed } from "vue";
import axios from "axios";

export default {
  name: "LienHeContact",
  setup() {
    const isLoading = ref(false);
    const hover = ref(false);

    const alert = reactive({
      open: false,
      message: "",
      severity: "",
    });

    const form = reactive({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    const errors = reactive({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    const validateForm = () => {
      errors.name = form.name ? "" : "Tên là bắt buộc";
      errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ? ""
        : "Email không hợp lệ";
      errors.subject = form.subject ? "" : "Chủ đề là bắt buộc";
      errors.message = form.message ? "" : "Tin nhắn là bắt buộc";

      return !errors.name && !errors.email && !errors.subject && !errors.message;
    };

    const onSubmit = async () => {
      if (!validateForm()) return;

      isLoading.value = true;
      try {
        await axios.post("http://localhost:5000/api/contact", {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        });

        alert.open = true;
        alert.message = "Gửi thông tin thành công!";
        alert.severity = "success";

        // Reset form
        form.name = "";
        form.email = "";
        form.subject = "";
        form.message = "";
      } catch (err) {
        console.error("Lỗi khi gửi liên hệ:", err);
        alert.open = true;
        alert.message = "Gửi thông tin thất bại!";
        alert.severity = "error";
      } finally {
        isLoading.value = false;
      }
    };

    const closeAlert = () => {
      alert.open = false;
    };

    const buttonStyle = computed(() => ({
      borderRadius: "8px",
      fontWeight: "600",
      backgroundColor: hover.value ? "#e83e8c" : "#0d6efd",
      borderColor: "transparent",
      transition: "all 0.3s ease-in-out",
    }));

    return {
      form,
      errors,
      isLoading,
      alert,
      onSubmit,
      closeAlert,
      buttonStyle,
      hover,
    };
  },
};
</script>

