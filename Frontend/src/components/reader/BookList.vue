<template>
  <div class="book-list">
    <LoadingSpinner :show="loading" />

    <!-- Tiêu đề -->
    <div class="text-center mb-4">
      <h2 class="display-5 fw-semibold">📚 Thư Viện Sách</h2>
    </div>

    <div
      v-if="error"
      class="alert alert-danger alert-dismissible fade show"
      role="alert"
    >
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Confirmation Modal -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showConfirmModal }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Xác nhận mượn sách</h5>
            <button
              type="button"
              class="btn-close"
              @click="closeConfirmModal"
            ></button>
          </div>
          <div class="modal-body">
            <p>Bạn muốn mượn '{{ selectedBook?.tenSach }}'?</p>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="closeConfirmModal"
            >
              Hủy
            </button>
            <button
              type="button"
              class="btn btn-primary"
              @click="handleConfirmBorrow"
              :disabled="loading"
            >
              {{ loading ? "Đang xử lý..." : "Mượn sách" }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showConfirmModal"></div>

    <!-- Tìm kiếm và lọc nâng cao -->
    <div class="row justify-content-center mb-4">
      <div class="col-md-11">
        <div class="row g-3 align-items-end filter-glass p-3 rounded-3">
          <!-- Ô Tìm kiếm + icon -->
          <div class="col-lg-4 col-md-6">
            <label class="form-label fw-semibold text-white">🔍 Tìm kiếm</label>
            <div class="position-relative">
              <input
                v-model="filters.search"
                type="text"
                class="form-control form-control-sm glass-input pe-5"
                placeholder="Tên sách, mã sách, tác giả..."
              />
              <!-- Icon nằm bên phải ô input -->
              <i
                class="bi bi-camera text-white position-absolute top-50 end-0 translate-middle-y me-3 fs-5 icon-hover"
                role="button"
                title="Tìm kiếm bằng hình ảnh"
                @click="isImageSearchOpen = true"
              ></i>
            </div>
          </div>

          <!-- Ô Tác giả -->
          <div class="col-lg-3 col-md-6">
            <label class="form-label fw-semibold text-white">✍️ Tác giả</label>
            <select
              v-model="filters.author"
              class="form-select form-select-sm glass-input"
            >
              <option value="">-- Tất cả --</option>
              <option
                v-for="author in uniqueAuthors"
                :key="author"
                :value="author"
              >
                {{ author }}
              </option>
            </select>
          </div>

          <!-- Ô Năm xuất bản -->
          <div class="col-lg-2 col-md-6">
            <label class="form-label fw-semibold text-white">📅 Năm XB</label>
            <select
              v-model="filters.year"
              class="form-select form-select-sm glass-input"
            >
              <option value="">-- Tất cả --</option>
              <option v-for="year in uniqueYears" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </div>

          <!-- Ô Xuất xứ -->
          <div class="col-lg-3 col-md-6">
            <label class="form-label fw-semibold text-white">🌍 Xuất xứ</label>
            <select
              v-model="filters.origin"
              class="form-select form-select-sm glass-input"
            >
              <option value="">-- Tất cả --</option>
              <option
                v-for="origin in uniqueOrigins"
                :key="origin"
                :value="origin"
              >
                {{ origin }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal tìm kiếm bằng hình ảnh -->
    <div
      v-if="isImageSearchOpen"
      class="modal fade show"
      style="display: block"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Tìm kiếm bằng hình ảnh</h5>
            <button
              type="button"
              class="btn-close"
              @click="isImageSearchOpen = false"
            ></button>
          </div>
          <div class="modal-body">
            <!-- Upload file -->
            <input
              type="file"
              @change="handleImageUpload"
              class="form-control mb-2"
            />

            <!-- Preview ảnh (file hoặc URL) -->
            <div v-if="previewImage" class="mt-2 text-center">
              <img :src="previewImage" class="img-fluid rounded" />
            </div>

            <div v-if="searchResults && searchResults.length > 0">
              <div class="row">
                <div
                  class="col-md-4"
                  v-for="(book, index) in searchResults"
                  :key="index"
                >
                  <div class="card">
                    <img
                      :src="`http://localhost:5000/${book.imagePath}`"
                      class="card-img-top"
                      alt="Ảnh sách"
                    />
                    <div class="card-body">
                      <h5 class="card-title">{{ book.tenSach }}</h5>
                      <p class="card-text">Mã sách: {{ book.maSach }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else>
              <p>Không có kết quả nào.</p>
            </div>
          </div>
          <div class="modal-footer">
            <button
              class="btn btn-secondary"
              @click="isImageSearchOpen = false"
            >
              Đóng
            </button>
            <button class="btn btn-primary" @click="searchByImage">
              Tìm kiếm
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Backdrop -->
    <div v-if="isImageSearchOpen" class="modal-backdrop fade show"></div>

    <!-- Danh sách sách -->

    <div class="row row-cols-1 row-cols-md-4 g-4" v-show="books.length > 0">
      <div class="col" v-for="book in books" :key="book._id">
        <div class="card h-100 shadow-sm border-0">
          <div
            class="card-img-top image-wrapper"
            style="
              height: 250px;
              overflow: hidden;
              display: flex;
              justify-content: center;
              align-items: center;
              background-color: #f4f4f4;
            "
          >
            <img
              :src="`${API_URL}/${
                book.imagePath || 'uploads/default-book.jpg'
              }`"
              style="
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
                transition: transform 0.3s ease;
              "
              alt="Book cover"
              class="book-cover"
            />
          </div>

          <div class="card-body">
            <h5 class="card-title text-primary fw-bold mb-3 text-center">
              {{ book.tenSach }}
            </h5>

            <div class="info-row">
              <span>Mã sách:</span>
              <strong>{{ book.maSach }}</strong>
            </div>

            <div class="info-row">
              <span>Năm xuất bản:</span>
              <strong>{{ book.namXuatBan }}</strong>
            </div>

            <div class="info-row">
              <span>Tác giả:</span>
              <strong>{{
                book.maTacGia?.tenTacGia || "Chưa có tác giả"
              }}</strong>
            </div>

            <div class="info-row">
              <span>Xuất xứ:</span>
              <strong>{{ book.nguonGoc }}</strong>
            </div>

            <div class="info-row1">
              <span>Số quyển còn:</span>
              <strong :class="{ 'text-danger': book.soQuyen === 0 }">
                {{ book.soQuyen }}
              </strong>
            </div>
          </div>

          <div class="card-footer bg-transparent border-0 text-center">
            <button
              class="btn btn-outline-primary w-100"
              @click="borrowBook(book._id)"
              :disabled="book.soQuyen === 0 || loading"
            >
              {{ loading ? "Đang xử lý..." : "📚 Mượn sách" }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Hiển thị thông báo khi không có sách và không đang tải -->
    <div
      v-if="!loading && books.length === 0 && hasSearched"
      class="bg-dark text-center p-4"
    >
      <i class="bi bi-emoji-frown fs-3 d-block mb-2 text-danger"></i>
      <strong class="text-white fs-5">
        Không tìm thấy kết quả phù hợp với từ khóa hiện tại.
      </strong>
    </div>

  </div>
</template>

<script>
import { ref, onMounted, computed, getCurrentInstance, watch } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

export default {
  name: "BookList",
  components: { LoadingSpinner },
  setup() {
    const { proxy } = getCurrentInstance();
    const error = ref(null);
    const loading = ref(false);
    const filters = ref({
      search: "",
      author: "",
      year: "",
      origin: "",
    });
    const hasSearched = ref(false);
    const selectedBook = ref(null);
    const selectedBookId = ref(null);
    const showConfirmModal = ref(false);
    const store = useStore();
    const API_URL = import.meta.env.VITE_API_IMAGE_URL;
    const API_URL_AI = import.meta.env.VITE_API_IMAGE_URL_AI;

    const allBooks = computed(() => store.getters["book/allBooks"]);

    // Lọc nâng cao
    const books = computed(() => {
      const search = filters.value.search.toLowerCase().trim();

      return allBooks.value.filter((book) => {
        const matchSearch =
          !search ||
          book.tenSach?.toLowerCase().includes(search) ||
          book.maSach?.toLowerCase().includes(search) ||
          book.maNXB?.tenNXB?.toLowerCase().includes(search) ||
          book.nguonGoc?.toLowerCase().includes(search) ||
          book.maTacGia?.tenTacGia?.toLowerCase().includes(search);

        const matchAuthor =
          !filters.value.author ||
          book.maTacGia?.tenTacGia === filters.value.author;

        const matchYear =
          !filters.value.year || book.namXuatBan === filters.value.year;

        const matchOrigin =
          !filters.value.origin || book.nguonGoc === filters.value.origin;

        return matchSearch && matchAuthor && matchYear && matchOrigin;
      });
    });

    const searchResults = ref([]); // Lưu trữ kết quả tìm kiếm từ hình ảnh
    const isImageSearchOpen = ref(false);
    const imageFile = ref(null);
    const imageUrl = ref("");
    const previewImage = ref(null);

    // Watch khi người dùng nhập URL -> update preview
    watch(imageUrl, (newUrl) => {
      if (newUrl) {
        previewImage.value = newUrl;
        imageFile.value = null; // nếu dùng URL thì xóa file trước đó
      }
    });

    // Theo dõi khi người dùng gõ text tìm kiếm
    watch(() => filters.value.search, (newSearch) => {
      if (newSearch && newSearch.trim() !== "") {
        hasSearched.value = true;
      }
    });


    // Upload file -> update preview
    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        imageFile.value = file;
        previewImage.value = URL.createObjectURL(file);
        imageUrl.value = ""; // nếu dùng file thì xóa URL
      }
    };

    // Gọi API tìm kiếm bằng ảnh (file hoặc URL)
    const searchByImage = async () => {
      // ... (logic kiểm tra file/url không thay đổi)
      if (!imageFile.value && !imageUrl.value) {
        alert("Vui lòng chọn file hoặc nhập link ảnh!");
        return;
      }

      const formData = new FormData();
      if (imageFile.value) {
        formData.append("image", imageFile.value);
      }
      // GHI CHÚ: Backend (Node.js) hiện tại chỉ xử lý upload file qua Multer,
      // nên tìm kiếm bằng URL có thể không hoạt động như mong đợi.
      if (imageUrl.value) {
        formData.append("imageUrl", imageUrl.value);
      }

      // Tạm thời xóa kết quả cũ để hiển thị trạng thái loading (nếu có)
      searchResults.value = [];

      try {
        const res = await fetch("/api/search-by-image", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const errorText = await res.text();
          console.error("Lỗi từ server:", errorText);
          // Nếu backend trả về 404 (Không tìm thấy sách), ta hiển thị cảnh báo
          if (res.status === 404) {
            alert("Không tìm thấy sách nào trùng khớp.");
            return;
          }
          throw new Error("Lỗi server");
        }

        const results = await res.json();

        // ------------------ THÊM DEBUG LOG MỚI ------------------
        console.log("Kết quả từ API (Frontend nhận):", results);
        console.log(
          "Kiểu dữ liệu nhận được:",
          Array.isArray(results) ? "Array" : typeof results
        );
        // --------------------------------------------------------

        // LOGIC SỬA ĐỔI: Kiểm tra chặt chẽ xem đó có phải là mảng không
        if (Array.isArray(results)) {
          searchResults.value = results;
        } else {
          // Nếu backend trả về một đối tượng đơn (không phải mảng), cố gắng đóng gói nó
          searchResults.value = [results];
        }

        // Cảnh báo nếu mảng searchResults vẫn rỗng sau khi gán
        if (searchResults.value.length === 0) {
          console.warn(
            "Dữ liệu nhận được là mảng rỗng. Vui lòng kiểm tra dữ liệu trả về."
          );
        }
      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
        alert("Đã xảy ra lỗi khi tìm kiếm hình ảnh");
        searchResults.value = [];
      } finally {
        imageFile.value = null;
        imageUrl.value = "";
        previewImage.value = null;
      }
    };

    // Danh sách các giá trị duy nhất cho dropdown
    const uniqueAuthors = computed(() => [
      ...new Set(
        allBooks.value.map((b) => b.maTacGia?.tenTacGia).filter(Boolean)
      ),
    ]);

    const uniqueYears = computed(() =>
      [
        ...new Set(allBooks.value.map((b) => b.namXuatBan).filter(Boolean)),
      ].sort((a, b) => b - a)
    );

    const uniqueOrigins = computed(() => [
      ...new Set(allBooks.value.map((b) => b.nguonGoc).filter(Boolean)),
    ]);

    const fetchBooks = async () => {
      try {
        loading.value = true;
        await store.dispatch("book/fetchBooks");
      } catch (err) {
        error.value = err.message;
        console.error("Error fetching books:", err);
      } finally {
        loading.value = false;
      }
    };

    const borrowBook = (bookId) => {
      selectedBook.value = books.value.find((book) => book._id === bookId);
      selectedBookId.value = bookId;
      showConfirmModal.value = true;
    };

    const closeConfirmModal = () => {
      showConfirmModal.value = false;
      selectedBookId.value = null;
      selectedBook.value = null;
    };

    const handleConfirmBorrow = async () => {
      try {
        loading.value = true;
        await store.dispatch(
          "borrow/createBorrowRequest",
          selectedBookId.value
        );
        proxy.$toast.show(
          "Yêu cầu mượn sách đã được gửi. Vui lòng chờ quản lý duyệt!",
          "success"
        );
        closeConfirmModal();
        await fetchBooks();
      } catch (error) {
        proxy.$toast.show(
          error.response?.data?.message || "Có lỗi xảy ra",
          "danger"
        );
      } finally {
        loading.value = false;
      }
    };

    const clearError = () => {
      error.value = null;
      store.commit("book/SET_ERROR", null);
    };

    onMounted(fetchBooks);

    return {
      books,
      loading,
      error,
      filters,
      uniqueAuthors,
      uniqueYears,
      uniqueOrigins,
      borrowBook,
      showConfirmModal,
      closeConfirmModal,
      handleConfirmBorrow,
      selectedBook,
      clearError,
      API_URL,
      API_URL_AI,
      searchResults,
      isImageSearchOpen,
      imageUrl,
      previewImage,
      handleImageUpload,
      searchByImage,
      hasSearched,
    };
  },
};
</script>

<style scoped>
.card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: scale(1.03);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.book-cover:hover {
  transform: scale(1.05);
}

.card-title {
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.card-footer {
  padding-top: 0;
}

.btn-outline-primary {
  transition: 0.3s ease;
}

.btn-outline-primary:hover {
  background-color: #0d6efd;
  color: white;
}

.text-danger {
  font-weight: bold;
}

.card-body {
  font-size: 1.1rem;
  color: #222;
  font-family: "Times New Roman", Times, serif;
}

/* nút tìm kiếm */
.filter-glass {
  background: rgba(255, 255, 255, 0);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  transition: 0.3s ease;
}

.glass-input {
  background: rgba(255, 255, 255, 0.1);
  color: #ffe600ff;
  font-weight: 600;
  font-size: 1rem;
  font-family: "Times New Roman", Times, serif;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
}

.glass-input:focus {
  background: rgba(255, 255, 255, 0.15);
  border-color: #66a3ff;
  box-shadow: 0 0 0 0.15rem rgba(102, 163, 255, 0.25);
  color: #000;
  font-weight: 600;
}

::placeholder {
  color: #000000ff;
  opacity: 0.8;
}

/* Icon camera đẹp và tương tác */
.icon-hover {
  cursor: pointer;
  transition: 0.25s ease;
  opacity: 0.8;
}
.icon-hover:hover {
  opacity: 1;
  color: #00ffff;
  transform: scale(1.4);
}

.text-center h2 {
  font-family: "Pacifico", cursive;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.4;
  color: #ffffff; /* hồng pastel nhẹ */
  text-shadow: 0 0 10px #000ed3ff, 0 0 25px #000;
  margin-bottom: 2rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dashed #eee;
  padding: 6px 0;
}

.info-row span {
  color: #010000ff;
}

.info-row strong {
  color: #ff0000cb;
}

.info-row1 {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dashed #eee;
  padding: 6px 0;
}

.info-row1 span {
  color: #010000ff;
}

.info-row1 strong {
  color: #069320ff;
  font-size: 1.4rem;
}

.hero-content h1 {
  font-size: 4rem;
  font-weight: 900;
  line-height: 1.3;
  margin-bottom: 3rem;
  letter-spacing: 3px;
}
</style>
