<template>
  <div class="author-management">
    <LoadingSpinner :show="loading" />
    <!-- Header section -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="mb-0 hero-content">✍️ Quản lý tác giả</h2>
      <button class="btn btn-primary custom-btn" @click="showAddModal = true">
        <i class="fas fa-plus"></i> Thêm tác giả
      </button>
    </div>
    <!-- Error Alert -->
    <div
      v-if="error"
      class="alert alert-danger alert-dismissible fade show"
      role="alert"
    >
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
            placeholder="Tìm kiếm theo Mã TG hoặc Tên TG"
          />
          <span class="input-group-text">
            <i class="fas fa-search"></i>
          </span>
        </div>
      </div>
    </div>

    <!-- Danh sách tác giả -->
    <div class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Mã Tác Giả</th>
            <th>Tên Tác Giả</th>
            <th>Số Điện Thoại</th>
            <th>Địa Chỉ</th>
            <th>Số Sách Đã Xuất Bản</th>
            <th>Thao Tác</th>
          </tr>
        </thead>
        <tbody>
  <tr v-for="author in filteredAuthors" :key="author._id">
    <td>{{ author.maTacGia }}</td>
    <td>{{ author.tenTacGia }}</td>
    <td>{{ author.soDienThoai }}</td>
    <td>{{ author.diaChi }}</td>
    <td>{{ getAuthorBookCount(author._id) }}</td>
    <td>
      <button class="btn btn-sm btn-info me-2" @click="editAuthor(author)">
        <i class="fas fa-edit"></i>
      </button>
      <button class="btn btn-sm btn-danger" @click="confirmDelete(author)">
        <i class="fas fa-trash"></i>
      </button>
    </td>
  </tr>
</tbody>

      </table>
    </div>
    <!-- Modal thêm/sửa tác giả -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showAddModal }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              {{ editingAuthor ? "Sửa thông tin tác giả" : "Thêm tác giả" }}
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
                <label for="maTacGia" class="form-label"
                  >Mã tác giả <span class="text-danger">*</span></label
                >
                <input
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.maTacGia }"
                  v-model="AuthorForm.maTacGia"
                  required
                />
                <div class="invalid-feedback" v-if="errors.maTacGia">
                  {{ errors.maTacGia }}
                </div>
              </div>
              <div class="mb-3">
                <label for="tenTacGia" class="form-label"
                  >Tên tác giả <span class="text-danger">*</span></label
                >
                <input
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.tenTacGia }"
                  v-model="AuthorForm.tenTacGia"
                  required
                />
                <div class="invalid-feedback" v-if="errors.tenTacGia">
                  {{ errors.tenTacGia }}
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label">Số điện thoại</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="AuthorForm.soDienThoai"
                />
              </div>
              <div class="mb-3">
                <label for="diaChi" class="form-label">Địa chỉ</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="AuthorForm.diaChi"
                />
              </div>
              <div class="text-end">
                <button
                  type="button"
                  class="btn btn-secondary me-2"
                  @click="closeModal"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="loading"
                >
                  {{
                    loading
                      ? "Đang xử lý..."
                      : editingAuthor
                      ? "Cập nhật"
                      : "Thêm mới"
                  }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal xác nhận xóa tác giả -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showDeleteModal }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Xác nhận xóa tác giả</h5>
            <button
              type="button"
              class="btn-close"
              @click="closeDeteleModal"
            ></button>
          </div>
          <div class="modal-body">
            <p>
              Bạn có chắc chắn muốn xóa tác giả "<strong>{{
                selectedAuthor?.tenTacGia
              }}</strong
              >" không?
            </p>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="closeDeteleModal"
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

    <div
      class="modal-backdrop fade show"
      v-if="showAddModal || showDeleteModal"
    ></div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { validateAuthorForm } from "@/utils/validation";
import { showError } from "@/utils/notifications";
import { getCurrentInstance } from "vue";

export default {
  name: "AuthorManagement",
  components: { LoadingSpinner },
  setup() {
    const { proxy } = getCurrentInstance();
    const store = useStore();
    const showAddModal = ref(false);
    const editingAuthor = ref(null);
    const searchTerm = ref("");
    const showDeleteModal = ref(false);
    const selectedAuthor = ref(null);
    const AuthorForm = ref({
      maTacGia: "",
      tenTacGia: "",
      soDienThoai: "",
      diaChi: "",
    });
    const errors = ref({});

    const authors = computed(() => store.getters["author/allAuthors"]);
    const loading = computed(() => store.getters["author/isLoading"]);
    const error = computed(() => store.getters["author/error"]);

    const fetchAuthors = async () => {
      await store.dispatch("author/fetchAuthors");
    };
    const filteredAuthors = computed(() => {
      if (!searchTerm.value.trim()) return authors.value;
      const search = searchTerm.value.toLowerCase().trim();
      return authors.value.filter(
        (author) =>
          author.tenTacGia.toLowerCase().includes(search) ||
          author.maTacGia.toLowerCase().includes(search)
      );
    });
    const confirmDelete = (author) => {
      selectedAuthor.value = author;
      showDeleteModal.value = true;
    };
    const closeDeteleModal = () => {
      showDeleteModal.value = false;
      selectedAuthor.value = null;
    };

    const handleDelete = async () => {
      try {
        await store.dispatch("author/deleteAuthor", selectedAuthor.value._id);
        await fetchAuthors();
        closeDeteleModal();
        proxy.$toast.show("Xoá tác giả thành công", "success");
      } catch (err) {
        showError("Lỗi khi xóa tác giả: " + err.message);
      }
    };
    const closeModal = () => {
      showAddModal.value = false;
      editingAuthor.value = null;
      AuthorForm.value = {
        maTacGia: "",
        tenTacGia: "",
        soDienThoai: "",
        diaChi: "",
      };
      errors.value = {};
    };
    const allBooks = computed(() => store.getters["book/allBooks"]);

    const getAuthorBookCount = (authorId) => {
      return allBooks.value.filter((book) => book.maTacGia?._id === authorId)
        .length;
    };
    const fetchData = async () => {
      try {
        await Promise.all([
          store.dispatch("author/fetchAuthors"),
          store.dispatch("book/fetchBooks"),
        ]);
      } catch (err) {
        showError("Lỗi khi tải dữ liệu: " + err.message);
      }
    };

    const editAuthor = (author) => {
      editingAuthor.value = author;
      AuthorForm.value = { ...author };
      showAddModal.value = true;
    };
    const handleSubmit = async () => {
      try {
        const { isValid, errors: validationErrors } = validateAuthorForm(
          AuthorForm.value
        );
        if (!isValid) {
          errors.value = validationErrors;
          return;
        }
        if (editingAuthor.value) {
          await store.dispatch("author/updateAuthor", {
            id: editingAuthor.value._id,
            authorData: AuthorForm.value,
          });
          proxy.$toast.show("Cập nhật tác giả thành công", "success");
        } else {
          const response = await store.dispatch(
            "author/createAuthor",
            AuthorForm.value
          );
          console.log("Response from createAuthor:", response); // Log để kiểm tra
          proxy.$toast.show("Thêm tác giả thành công", "success");
        }
        await fetchAuthors();
        closeModal();
      } catch (err) {
        console.error("Error details:", err.response?.data || err.message); // Log lỗi chi tiết
        showError("Lỗi khi lưu tác giả: " + err.message);
      }
    };
    const clearError = () => {
      store.commit("author/SET_ERROR", null);
    };

    onMounted(fetchAuthors);

    return {
      showAddModal,
      editingAuthor,
      AuthorForm,
      errors,
      loading,
      error: computed(() => store.getters["author/error"]),
      authors,
      filteredAuthors,
      searchTerm,
      closeModal,
      editAuthor,
      handleSubmit,
      clearError,
      getAuthorBookCount,
      showDeleteModal,
      selectedAuthor,
      confirmDelete,
      closeDeteleModal,
      handleDelete,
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
  font-family: "Pacifico", cursive;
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
