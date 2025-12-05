<template>
  <div class="overdue-books">
    <LoadingSpinner :show="loading" />

    <!--  <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="mb-5 hero-content">Sách Đang Quá Hạn</h2>
        <button class="btn btn-primary custom-btn" @click="fetchOverdueBooks">
          <i class="fas fa-sync-alt me-2"></i> Làm mới
        </button>
    </div> -->

    <!-- Error Alert -->
    <div
      v-if="error"
      class="alert alert-danger alert-dismissible fade show"
      role="alert"
    >
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Thống kê tóm tắt -->
    <div class="row mb-4">
      <div class="col-md-4">
        <div class="card border-danger">
          <div class="card-body text-center">
            <h3 class="text-danger">{{ overdueBooks.length }}</h3>
            <p class="text-muted mb-0">Sách đang quá hạn</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card border-warning">
          <div class="card-body text-center">
            <h3 class="text-warning">{{ totalEstimatedPenalty }}</h3>
            <p class="text-muted mb-0">Tổng phạt dự kiến</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card border-info">
          <div class="card-body text-center">
            <h3 class="text-info">{{ averageOverdueDays.toFixed(1) }}</h3>
            <p class="text-muted mb-0">Trung bình ngày quá hạn</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Danh sách sách quá hạn -->
    <div class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Độc giả</th>
            <th>Sách</th>
            <th>Ngày hẹn trả</th>
            <th>Số ngày quá hạn</th>
            <th>Phạt dự kiến</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in sortedOverdueBooks" :key="book._id">
            <td>
              <strong>{{ getReaderName(book.maDocGia) }}</strong
              ><br />
              <small class="text-muted">
                Mã: {{ book.maDocGia?.maDocGia || "N/A" }}
                <span v-if="book.maDocGia?.email">
                  <br />Email: {{ book.maDocGia.email }}
                </span>
                <span v-if="book.maDocGia?.soDienThoai">
                  <br />SĐT: {{ book.maDocGia.soDienThoai }}
                </span>
              </small>
            </td>
            <td>
              <strong>{{ book.maSach?.tenSach || "N/A" }}</strong
              ><br />
              <small class="text-muted">
                Mã sách: {{ book.maSach?.maSach || "N/A" }}
              </small>
            </td>
            <td>
              {{ formatDate(book.ngayHenTra) }}
            </td>
            <td>
              <span class="badge bg-danger fs-6">
                {{ book.soNgayQuaHan }} ngày
              </span>
            </td>
            <td>
              <span class="text-danger fw-bold">
                {{ formatCurrency(book.tienPhatDuKien) }}
              </span>
            </td>
            <td>
              <button
                class="btn btn-sm btn-info me-2"
                @click="markAsReturned(book._id)"
                :disabled="loading"
              >
                <i class="fas fa-undo"></i> Đánh dấu đã trả
              </button>
              <button
                class="btn btn-sm btn-warning"
                @click="sendReminder(book)"
                :disabled="loading"
              >
                <i class="fas fa-bell"></i> Nhắc nhở
              </button>
            </td>
          </tr>
          <tr v-if="overdueBooks.length === 0 && !loading">
            <td colspan="6" class="text-center text-muted py-4">
              <i class="fas fa-check-circle fa-2x mb-2 text-success"></i><br />
              Không có sách nào đang quá hạn
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal nhắc nhở -->
    <teleport to="body">
      <div class="modal fade" id="reminderModal" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Gửi nhắc nhở trả sách</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <p>
                <strong>Độc giả:</strong>
                {{ getReaderName(selectedBook?.maDocGia) }}
              </p>
              <p><strong>Sách:</strong> {{ selectedBook?.maSach?.tenSach }}</p>
              <p>
                <strong>Quá hạn:</strong>
                <span class="text-danger">
                  {{ selectedBook?.soNgayQuaHan }} ngày
                </span>
              </p>
              <p>
                <strong>Phạt dự kiến:</strong>
                <span class="text-danger">
                  {{ formatCurrency(selectedBook?.tienPhatDuKien) }}
                </span>
              </p>
              <div class="mb-3">
                <label class="form-label">Nội dung nhắc nhở:</label>
                <textarea
                  class="form-control"
                  v-model="reminderMessage"
                  rows="4"
                  placeholder="Nhập nội dung nhắc nhở..."
                ></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Hủy
              </button>
              <button
                type="button"
                class="btn btn-primary"
                @click="sendReminderMessage"
                :disabled="!reminderMessage.trim() || isSending"
              >
                <span
                  v-if="isSending"
                  class="spinner-border spinner-border-sm"
                  role="status"
                  aria-hidden="true"
                ></span>
                <i v-else class="fas fa-paper-plane"></i>
                {{ isSending ? "Đang gửi..." : "Gửi nhắc nhở" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script>
import { ref, computed, onMounted, nextTick } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showSuccess, showError } from "@/utils/notifications";
import axios from "axios";

export default {
  name: "OverdueBooks",
  components: { LoadingSpinner },

  setup() {
    const store = useStore();
    const loading = ref(false); // Dùng cho việc fetch dữ liệu
    const isSending = ref(false); //  Dùng cho việc gửi email
    const error = ref(null);
    const selectedBook = ref(null);
    const reminderMessage = ref("");

    const overdueBooks = computed(
      () => store.getters["borrow/currentOverdueBooks"]
    );

    const sortedOverdueBooks = computed(() => {
      return [...overdueBooks.value].sort(
        (a, b) => b.soNgayQuaHan - a.soNgayQuaHan
      );
    });

    const totalEstimatedPenalty = computed(() => {
      const total = overdueBooks.value.reduce(
        (sum, book) => sum + book.tienPhatDuKien,
        0
      );
      return formatCurrency(total);
    });

    const averageOverdueDays = computed(() => {
      if (overdueBooks.value.length === 0) return 0;
      const totalDays = overdueBooks.value.reduce(
        (sum, book) => sum + book.soNgayQuaHan,
        0
      );
      return totalDays / overdueBooks.value.length;
    });

    const formatDate = (date) => {
      if (!date) return "N/A";
      return new Date(date).toLocaleDateString("vi-VN");
    };

    const formatCurrency = (value) => {
      if (!value) return "0 ₫";
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    };

    const getReaderName = (reader) => {
      if (!reader) return "N/A";
      return `${reader.hoLot || ""} ${reader.ten || ""}`.trim() || "N/A";
    };

    const fetchOverdueBooks = async () => {
      loading.value = true;
      try {
        await store.dispatch("borrow/fetchCurrentOverdueBooks");
      } catch (err) {
        error.value = err.message;
        showError(err);
      } finally {
        loading.value = false;
      }
    };

    const markAsReturned = async (requestId) => {
      try {
        await store.dispatch("borrow/updateBorrowStatus", {
          id: requestId,
          status: "Đã trả",
        });
        showSuccess("Đã đánh dấu sách đã được trả");
        await fetchOverdueBooks(); // Cập nhật lại danh sách
      } catch (err) {
        showError(err);
      }
    }; // OverdueBooks.vue (Trong hàm sendReminder)

    const sendReminder = async (book) => {
      selectedBook.value = book;

      reminderMessage.value = `
            <div style="max-width: 100%; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
    
  <div style="background: linear-gradient(135deg,#6a11cb 0%,#2575fc 100%); padding: 25px 20px; color: #fff; text-align: center;">
    <h3 style="margin: 0; font-size: 22px; font-family: 'Times New Roman', Times, serif;">🔔 Thông Báo Quan Trọng</h3>
    <p style="margin: 12px 0 0; font-size: 17px; opacity: 0.9; font-family: 'Times New Roman', Times, serif;">Về việc hoàn trả sách quá hạn</p>
  </div>

  <div style="padding: 25px; color: #333; background: #fff; font-size: 15px; line-height: 1.6; font-family: 'Times New Roman', Times, serif;">
    <p style="margin-top: 0;">Kính gửi <strong style="color: #007bff;">${getReaderName(
      book.maDocGia
    )}</strong>,</p>
    
    <p>Chúng tôi xin gửi lời nhắc nhở về việc mượn sách đã quá hạn. Vui lòng xem chi tiết dưới đây và sắp xếp trả sách sớm nhất.</p>

    <h4 style="font-size: 16px; margin-top: 20px; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px; color: #555; font-family: 'Times New Roman', Times, serif;">Chi tiết Quá Hạn</h4>
    
    <table style="width:100%; border-collapse: collapse; margin-bottom: 20px; font-family: 'Times New Roman', Times, serif;">
      <tbody>
        <tr style="background:#f9f9fb;">
          <td style="padding: 10px 15px; font-weight: bold; width: 40%; border: 1px solid #e1e1e1;">Tên sách:</td>
          <td style="padding: 10px 15px; border: 1px solid #e1e1e1;">${
            book.maSach?.tenSach
          }</td>
        </tr>
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; background:#f9f9fb; border: 1px solid #e1e1e1;">Ngày hẹn trả:</td>
          <td style="padding: 10px 15px; border: 1px solid #e1e1e1;">${formatDate(
            book.ngayHenTra
          )}</td>
        </tr>
        <tr style="background:#f9f9fb;">
          <td style="padding: 10px 15px; font-weight: bold; border: 1px solid #e1e1e1;">Quá hạn:</td>
          <td style="padding: 10px 15px; border: 1px solid #e1e1e1;"><strong style="color: #dc3545;">${
            book.soNgayQuaHan
          } ngày</strong></td>
        </tr>
      </tbody>
    </table>

    <div style="background: #fff0f0; border: 1px solid #ffcccc; padding: 15px; border-radius: 6px; text-align: center; font-family: 'Times New Roman', Times, serif;">
      <strong style="color: #dc3545; font-size: 18px;">💰 Phí phạt dự kiến: ${formatCurrency(
        book.tienPhatDuKien
      )}</strong>
      <p style="margin: 5px 0 0; color: #000; font-size: 15px; font-weight: 600;">Vui lòng hoàn trả sách sớm nhất có thể để không phát sinh thêm phí.</p>
    </div>

    <p style="margin-top: 25px;">Trân trọng,</p>
    <p style="margin-bottom: 0;">Ban quản lý Thư viện</p>
  </div>

  <div style="background: #f7f9fa; color: #000; font-size: 14px; text-align: center; padding: 12px; border-top: 1px solid #e1e4e8; font-family: 'Times New Roman', Times, serif;">
    &copy; ${new Date().getFullYear()} Thư viện. Đây là email tự động, vui lòng không phản hồi lại.
  </div>

</div>
        `;

      await nextTick();

      // ... logic hiển thị modal (giữ nguyên) ...
      const modalElement = document.getElementById("reminderModal");
      if (!modalElement) {
        console.error("Không tìm thấy phần tử modal với id reminderModal");
        return;
      }

      const modal = new window.bootstrap.Modal(modalElement);
      modal.show();
    };

    const sendReminderMessage = async () => {
      if (!selectedBook.value || !reminderMessage.value.trim()) return;

      // 1.  BẬT LOADING
      isSending.value = true;

      try {
        // 1. GỌI API ĐỂ GỬI MAIL THỰC TẾ
        await axios.post("/api/reminders/send-email", {
          email: selectedBook.value.maDocGia.email,
          tenSach: selectedBook.value.maSach.tenSach, // Tên đã sửa để khớp Backend
          noiDung: reminderMessage.value,
        }); // Nếu gọi API thành công
        showSuccess("Đã gửi email nhắc nhở thành công đến độc giả!"); // Đóng modal

        const modal = window.bootstrap.Modal.getInstance(
          document.getElementById("reminderModal")
        );
        modal.hide(); // Reset

        selectedBook.value = null;
        reminderMessage.value = "";
      } catch (err) {
        console.error("Lỗi khi gửi nhắc nhở:", err);
        showError("Có lỗi xảy ra khi gửi nhắc nhở. Vui lòng kiểm tra log.");
      } finally {
        // 2.  TẮT LOADING
        isSending.value = false;
      }
    };

    const clearError = () => {
      error.value = null;
      store.commit("borrow/SET_ERROR", null);
    };

    onMounted(fetchOverdueBooks);

    return {
      overdueBooks,
      sortedOverdueBooks,
      totalEstimatedPenalty,
      averageOverdueDays,
      loading,
      error,
      selectedBook,
      reminderMessage,
      formatDate,
      formatCurrency,
      getReaderName,
      fetchOverdueBooks,
      markAsReturned,
      sendReminder,
      sendReminderMessage,
      clearError,
      isSending,
    };
  },
};
</script>

<style scoped>
/* Tiêu đề */
h2.hero-content {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.4;
  color: #ffffff; /* hồng pastel nhẹ */
  text-shadow: 0 0 10px #d300b0ff, 0 0 25px #000;
  margin-bottom: 1rem;
  font-family: "Pacifico", cursive;
}

/* Nút làm mới */
.custom-btn {
  font-size: 1.2rem;
  padding: 9px 19px;
  border-radius: 8px;
  font-family: "Segoe UI", sans-serif;
}
.custom-btn i {
  font-size: 1rem;
}

.overdue-books {
  padding: 20px 0;
}

.card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.table {
  font-size: 0.95rem;
  border-collapse: collapse;
}
.table thead th {
  background-color: #e1f5fe;
  color: #0277bd;
  font-weight: 600;
  vertical-align: middle;
  padding: 12px;
}
.table-striped > tbody > tr:nth-child(odd) {
  background-color: #f8fbfc;
}
.btn-sm {
  padding: 4px 8px;
  font-size: 0.875rem;
}

.badge {
  font-size: 0.875em;
  padding: 0.5em 0.75em;
}

.text-danger {
  color: #dc3545 !important;
}

.text-warning {
  color: #ffc107 !important;
}

.text-info {
  color: #17a2b8 !important;
}

.fw-bold {
  font-weight: 700 !important;
}

.modal-content {
  border-radius: 12px;
  border: none;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.modal-header {
  border-bottom: 1px solid #e9ecef;
  padding: 20px 24px 16px;
}

.modal-body {
  padding: 20px 24px;
}

.modal-footer {
  border-top: 1px solid #e9ecef;
  padding: 16px 24px 20px;
}

.modal-backdrop {
  /* Giữ nguyên hoặc tăng nhẹ, thường là 1040 */
  z-index: 1040 !important;
}
.modal {
  /* Tăng lên 2000 hoặc 3000 */
  z-index: 2000 !important;
}
.modal-dialog {
  /* Tăng lên 2010 hoặc 3010 */
  z-index: 2010 !important;
}
</style>
