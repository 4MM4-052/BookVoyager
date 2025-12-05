// backend/controllers/authorController.js

// Import model TacGia (lưu ý: tên biến NhaXuatBan có thể là nhầm lẫn, nên là TacGia)
const TacGia = require('../models/TacGia');

// Lấy danh sách tác giả
const getAllAuthors = async (req, res) => {
  try {
    // Tìm tất cả bản ghi trong collection TacGia
    const authors = await TacGia.find();
    // Trả về danh sách tác giả dưới dạng JSON
    res.json(authors);
  } catch (error) {
    // Xử lý lỗi, trả về mã trạng thái 500 và thông báo lỗi
    res.status(500).json({ message: error.message });
  }
};

// Thêm tác giả mới
const createAuthor = async (req, res) => {
  try {
    const author = new TacGia(req.body);
    await author.save();
    res.status(201).json(author);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Mã tác giả đã tồn tại' });
    }
    console.error('Create author error:', error);
    res.status(400).json({ message: error.message });
  }
};


// Cập nhật thông tin tác giả
const updateAuthor = async (req, res) => {
  try {
    // Tìm và cập nhật tác giả theo ID, trả về bản ghi đã cập nhật
    const author = await TacGia.findByIdAndUpdate(
      req.params.id, // ID của tác giả từ tham số URL
      req.body, // Dữ liệu cập nhật từ body
      { new: true } // Trả về bản ghi sau khi cập nhật
    );
    // Kiểm tra nếu không tìm thấy tác giả
    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }
    // Trả về thông tin tác giả đã cập nhật
    res.json(author);
  } catch (error) {
    // Xử lý lỗi, trả về mã trạng thái 400 và thông báo lỗi
    res.status(400).json({ message: error.message });
  }
};

// Xóa tác giả
const deleteAuthor = async (req, res) => {
  try {
    // Tìm và xóa tác giả theo ID
    const author = await TacGia.findByIdAndDelete(req.params.id);
    // Kiểm tra nếu không tìm thấy tác giả
    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }
    // Trả về thông báo xóa thành công
    res.json({ message: 'Xóa tác giả thành công' });
  } catch (error) {
    // Xử lý lỗi, trả về mã trạng thái 500 và thông báo lỗi
    res.status(500).json({ message: error.message });
  }
};

// Lấy thông tin một tác giả theo ID
const getAuthorById = async (req, res) => {
  try {
    // Tìm tác giả theo ID từ tham số URL
    const author = await TacGia.findById(req.params.id);
    // Kiểm tra nếu không tìm thấy tác giả
    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }
    // Trả về thông tin tác giả
    res.json(author);
  } catch (error) {
    // Xử lý lỗi, trả về mã trạng thái 500 và thông báo lỗi
    res.status(500).json({ message: error.message });
  }
};

// Export các hàm để sử dụng trong routes
module.exports = {
  getAllAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getAuthorById
};