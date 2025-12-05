<template>
    <div class="staff-management">
      <LoadingSpinner :show="loading" />
      
      <!-- Header section -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="hero-content">👩‍💼 Quản lý nhân viên</h2>
        <button class="btn btn-primary custom-btn" @click="showAddModal = true">
          <i class="fas fa-plus"></i> Thêm nhân viên mới
        </button>
      </div>
  
      <!-- Error Alert -->
      <div v-if="error" class="alert alert-danger alert-dismissible fade show" role="alert">
        {{ error }}
        <button type="button" class="btn-close" @click="clearError"></button>
      </div>
  
    <div class="row mb-4">
      <div class="col-md-6">
        <div class="input-group">
          <input
            type="text"
            class="form-control"
            v-model="searchTerm"
            placeholder="Tìm kiếm theo MSNV, họ tên, chức vụ, địa chỉ, số điện thoại"
          />
          <span class="input-group-text">
            <i class="fas fa-search"></i>
          </span>
        </div>
      </div>
    </div>

    <!-- Danh sách nhân viên -->
    <div class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>MSNV</th>
            <th>Họ tên</th>
            <th>Chức vụ</th>
            <th>Địa chỉ</th>
            <th>Số điện thoại</th>
            <th>Vai trò</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="staff in filteredStaff" :key="staff._id">
            <td>{{ staff.MSNV }}</td>
            <td>{{ staff.hoTenNV }}</td>
            <td>{{ staff.chucVu }}</td>
            <td>{{ staff.diaChi }}</td>
            <td>{{ staff.soDienThoai }}</td>
            <td>{{ staff.role === "admin" ? "Quản trị" : "Nhân viên" }}</td>
            <td>
              <button
                class="btn btn-sm btn-info me-2"
                @click="editStaff(staff)"
              >
                <i class="fas fa-edit"></i>
              </button>
              <button
                class="btn btn-sm btn-danger"
                @click="confirmDelete(staff)"
              >
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal thêm/sửa nhân viên -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showAddModal }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              {{
                editingStaff ? "Sửa thông tin nhân viên" : "Thêm nhân viên mới"
              }}
            </h5>
            <button
              type="button"
              class="btn-close"
              @click="closeModal"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleSubmit" novalidate>
              <div class="mb-3">
                <label class="form-label">MSNV</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="staffForm.MSNV"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Họ tên</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="staffForm.hoTenNV"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Chức vụ</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="staffForm.chucVu"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Địa chỉ</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="staffForm.diaChi"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Số điện thoại</label>
                <input
                  type="tel"
                  class="form-control"
                  v-model="staffForm.soDienThoai"
                  required
                />
              </div>
              <div class="mb-3 position-relative">
                <label class="form-label">Mật khẩu</label>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  v-model="staffForm.password"
                  :required="!editingStaff"
                />
                <button
                  type="button"
                  class="btn btn-outline-secondary position-absolute top-50 end-0 translate-middle-y me-2"
                  @click="togglePasswordVisibility"
                  style="z-index: 1"
                >
                  <i
                    :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"
                  ></i>
                </button>
                <div class="invalid-feedback" v-if="errors.password">
                  {{ errors.password }}
                </div>
                <small class="text-muted" v-if="editingStaff">
                  Để trống nếu không muốn thay đổi mật khẩu
                </small>
              </div>
              <button type="submit" class="btn btn-primary">
                {{ editingStaff ? "Cập nhật" : "Thêm mới" }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="modal" tabindex="-1" :class="{ 'd-block': showDeleteModal }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Xác nhận xóa</h5>
            <button
              type="button"
              class="btn-close"
              @click="closeDeleteModal"
            ></button>
          </div>
          <div class="modal-body">
            <p>
              Bạn có chắc chắn muốn xóa nhân viên "{{ selectedStaff?.hoTenNV }}"
              không?
            </p>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="closeDeleteModal"
            >
              Hủy
            </button>
            <button
              type="button"
              class="btn btn-danger"
              @click="handleDelete"
              :disabled="loading"
            >
              {{ loading ? "Đang xử lý..." : "Xóa" }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showAddModal || showDeleteModal"></div>
  </div>
</template>

<script>
import { ref, onMounted, computed, getCurrentInstance } from "vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { validateStaffForm } from "@/utils/validation";
import { showError } from "@/utils/notifications";
import api from "@/services/api";

export default {
  name: "StaffManagement",
  components: { LoadingSpinner },
  setup() {
   const { proxy } = getCurrentInstance();
    const staffList = ref([]);
    const showAddModal = ref(false);
    const editingStaff = ref(null);
    const loading = ref(false);
    const error = ref(null);
    const showDeleteModal = ref(false);
    const selectedStaff = ref(null);
    const searchTerm = ref("");
    const staffForm = ref({
      MSNV: "",
      hoTenNV: "",
      chucVu: "",
      diaChi: "",
      soDienThoai: "",
      password: "",
    });
    const errors = ref({});
    const showPassword = ref(false); // Thêm trạng thái hiển thị mật khẩu

    const fetchStaff = async () => {
      loading.value = true;
      try {
        const response = await api.get("/nhanvien");
        staffList.value = response.data;
      } catch (err) {
        showError(err);
      } finally {
        loading.value = false;
      }
    };
    const confirmDelete = (staff) => {
      selectedStaff.value = staff;
      showDeleteModal.value = true;
    };

    const closeDeleteModal = () => {
      showDeleteModal.value = false;
      selectedStaff.value = null;
    };

    const handleDelete = async () => {
      try {
        await api.delete(`/nhanvien/${selectedStaff.value._id}`);
        await fetchStaff();
        closeDeleteModal();
        proxy.$toast.show("Xóa nhân viên thành công", "success");
      } catch (error) {
        showError(error);
      }
    };
    const filteredStaff = computed(() => {
      if (!searchTerm.value.trim()) return staffList.value;

      const search = searchTerm.value.toLowerCase().trim();
      return staffList.value.filter(
        (staff) =>
          staff.MSNV.toLowerCase().includes(search) ||
          staff.hoTenNV.toLowerCase().includes(search) ||
          staff.chucVu.toLowerCase().includes(search) ||
          staff.diaChi.toLowerCase().includes(search) ||
          staff.soDienThoai.includes(search)
      );
    });

    const closeModal = () => {
      showAddModal.value = false;
      editingStaff.value = null;
      staffForm.value = {
        MSNV: "",
        hoTenNV: "",
        chucVu: "",
        diaChi: "",
        soDienThoai: "",
        role: "staff",
        password: "",
      };
      errors.value = {}; // reset lỗi
    };


    const editStaff = (staff) => {
      editingStaff.value = staff;
      staffForm.value = { ...staff, password: "" };
      showAddModal.value = true;
    };

    const handleSubmit = async () => {
      try {
        const { isValid, errors: validationErrors } = validateStaffForm(
          staffForm.value
        );
        if (!isValid) {
          errors.value = validationErrors;
          return;
        }

        if (editingStaff.value) {
          await api.put(`/nhanvien/${editingStaff.value._id}`, staffForm.value);
        } else {
          await api.post("/nhanvien", staffForm.value);
        }
        await fetchStaff();
        closeModal();
      } catch (error) {
        showError(error);
      }
    };

    const clearError = () => {
      error.value = null;
    };

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    onMounted(fetchStaff);

    return {
      staffList,
      showAddModal,
      editingStaff,
      staffForm,
      loading,
      error,
      errors,
      searchTerm,
      filteredStaff,
      closeModal,
      editStaff,
      handleSubmit,
      showDeleteModal,
      selectedStaff,
      confirmDelete,
      closeDeleteModal,
      handleDelete,
      clearError,
      showPassword,
      togglePasswordVisibility,
    };
  },
};
</script>
  

  <style scoped>
h2.hero-content {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.4;
  color: #ffffff; /* hồng pastel nhẹ */
  text-shadow: 0 0 10px #000ed3ff, 0 0 25px #000;
  margin-bottom: 3rem;
  font-family: 'Pacifico', cursive;
}

/* Nút thêm mới */
/* Nút chung */
.custom-btn {
  font-size: 1.15rem;
  padding: 10px 22px;
  border-radius: 8px;
  font-family: "Segoe UI", sans-serif;
  font-weight: 500;
  color: #fff;
  display: inline-flex;
  align-items: center;
  gap: 8px; /* Khoảng cách giữa icon và chữ */
  transition: all 0.3s ease;
  border: none;
}

/* Icon trong nút */
.custom-btn i {
  font-size: 1.1rem;
  margin-right: 6px;
}

/* Gradient màu xanh */
.btn-primary {
  background: linear-gradient(135deg, #60c5f4 0%, #10a5eb 100%);
  box-shadow: 0 4px 12px rgba(16, 165, 235, 0.3);
}

/* Hover */
.btn-primary:hover {
  background: linear-gradient(135deg, #4bb7f0 0%, #0d91d4 100%);
  box-shadow: 0 6px 16px rgba(16, 165, 235, 0.4);
  transform: translateY(-2px);
}


.modal {
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-content {
  border-radius: 8px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

.input-group {
  max-width: 400px;
}

.input-group-text {
  background-color: #ffffff;
  border-left: none;
  border-radius: 0 6px 6px 0;
  color: #4fc3f7;
}

.form-control {
  border-right: none;
  border-radius: 6px 0 0 6px;
  font-size: 0.95rem;
}

.form-control:focus {
  border-color: #4fc3f7;
  box-shadow: 0 0 0 2px rgba(79, 195, 247, 0.1);
  outline: none;
}

.form-control:focus + .input-group-text {
  border-color: #4fc3f7;
}

.btn-sm {
  border-radius: 4px;
}

/* Table style */
.table {
  font-size: 1.2rem;
  border-collapse: collapse;
  font-family: "Times New Roman", Times, serif;
  text-align: center;
}

.table thead th {
  background-color: #e1f5fe;
  color: #096cabff !important;
  font-weight: 600;
  vertical-align: middle;
  text-align: center;
}

.table-striped > tbody > tr:nth-child(odd) {
  background-color: #f8fbfc;
}

/* Label */
.form-label {
  font-weight: 500;
  color: #37474f;
}

/* Alert & Modal titles */
h2,
.modal-title {
  color: #37474f;
  font-weight: 600;
}
  </style>