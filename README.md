# Thông Tin Sinh Viên
### Họ Tên: Trần Trương Ngọc Uyển 

### MSSV: B2207576  
# Video Demo  
### Trang Admin

[![Video 1](https://github.com/USERNAME/REPO/raw/main/thumb1.png)](https://drive.google.com/file/d/14sv7GFoto4FjBv2ARHot8wJxDp7C1fRR/view?usp=sharing)

### Trang Độc Giả

[![Video 2](https://github.com/USERNAME/REPO/raw/main/thumb2.png)](https://drive.google.com/file/d/14gqmKHwNIfrmuua0VVugHoBdXP2jBBiQ/view?usp=sharing)

# BookVoyager

📚 **BookVoyager** là hệ thống quản lý và mượn sách trực tuyến. Hệ thống giúp người dùng dễ dàng tra cứu thông tin sách, tác giả, nhà xuất bản, đồng thời cho phép mượn sách trực tuyến và theo dõi lịch sử mượn trả. Với giao diện thân thiện, BookVoyager không chỉ hỗ trợ độc giả tìm kiếm nhanh chóng mà còn giúp quản trị viên quản lý thư viện một cách hiệu quả, tiết kiệm thời gian và giảm thiểu sai sót trong quá trình quản lý.

Hệ thống còn tích hợp AI/ML để tìm kiếm sách dựa trên hình ảnh bìa, giúp người dùng tìm ra sách tương tự chỉ với một tấm ảnh, nâng cao trải nghiệm tìm kiếm hiện đại và trực quan. 

---

## 🔹 Tính năng chính

Hệ thống được thiết kế nhằm giúp **quản lý thư viện dễ dàng** và **người đọc tìm kiếm, mượn sách tiện lợi**. Hệ thống gồm hai phần: **Website độc giả** và **Website quản trị viên (Admin)**.

### 1. Website độc giả

- **Đăng ký / Đăng nhập / Đăng xuất**  
- **Giới thiệu sách**: Tìm kiếm và xem thông tin chi tiết sách (hình ảnh, tên, tác giả, năm xuất bản, xuất xứ, số lượng).  
- **Giới thiệu tác giả**: Tra cứu thông tin tác giả và danh sách sách do họ sáng tác.  
- **Giới thiệu nhà xuất bản**: Tra cứu thông tin nhà xuất bản và danh sách đầu sách.  
- **Mượn sách trực tuyến**: Hỗ trợ mượn sách online, tiết kiệm thời gian và thủ tục giấy tờ.  
- **Theo dõi lịch sử mượn trả**: Xem toàn bộ lịch sử mượn – trả, tình trạng sách, và số tiền phạt (nếu có).  
- **Liên hệ thư viện**: Gửi tin nhắn đến nhân viên qua hệ thống, nhận phản hồi qua email.  
- **Thông báo phạt trễ hạn**: Hệ thống tự động cập nhật và thông báo tiền phạt khi trả sách quá hạn.  
- **Cập nhật thông tin cá nhân**: Chỉnh sửa thông tin tài khoản.  
- **Thay đổi / Khôi phục mật khẩu**: Thay đổi mật khẩu qua OTP, hỗ trợ quên mật khẩu.  

### 2. Website quản trị viên – Admin

- **Quản lý dữ liệu**: Thêm, sửa, xóa, tìm kiếm các thông tin về:
  - Sách
  - Tác giả
  - Nhà xuất bản
  - Nhân viên
  - Độc giả
- **Quản lý mượn – trả sách**: Xét duyệt yêu cầu mượn, theo dõi lịch sử mượn trả, tình trạng sách, và số tiền phạt.  
- **Thống kê thư viện**:
  - Tổng số sách, tác giả, nhà xuất bản hiện có.  
  - Tổng số sách đang được mượn.  
- **Thống kê mượn trả**:
  - Số lượng sách quá hạn, tổng số lần trả trễ, tổng tiền phạt, số sách đã trả.  
  - Tỷ lệ trả sách đúng hạn và trễ.  
- **Danh sách sách quá hạn**: Hiển thị đầu sách quá hạn, số tiền phạt dự kiến, nhắc nhở độc giả qua email.  

---

## 🔹 Công nghệ sử dụng

- **Frontend:** Vue.js  
- **Backend:** Node.js + Express (API), Python + FastAPI (AI/ML), MongoDB (Database)  
- **AI/ML:** PyTorch, ResNet18

