// routes/searchRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const fetch = require('node-fetch'); // npm i node-fetch@2
const FormData = require('form-data'); // npm i form-data
const Sach = require('../models/Sach');

// Thư mục lưu tạm uploads
const uploadFolder = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

// Middleware multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Hàm cosine similarity (SỬA ĐỔI ĐỂ XỬ LÝ CHIA CHO 0)
function cosineSimilarity(vecA, vecB) {
  const dot = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const normA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const normB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  
  // QUAN TRỌNG: Kiểm tra nếu norm (độ dài vector) là 0 để tránh lỗi chia cho 0
  if (normA === 0 || normB === 0) {
      return 0;
  }

  return dot / (normA * normB);
}

// Route tìm kiếm bằng hình ảnh
router.post('/', upload.single('image'), async (req, res) => {
    if (!req.file) {
        console.log("Không nhận được file");
        return res.status(400).json({ message: 'Chưa có file!' });
    }

    console.log("Nhận được file:", req.file);

    try {
        const pythonAIService = 'http://localhost:8000/api/search-by-image';

        // Tạo mới FormData cho mỗi yêu cầu
        const formData = new FormData();
        const fileStream = fs.createReadStream(req.file.path);
        formData.append('file', fileStream);

        // Gửi yêu cầu đến dịch vụ AI
        const response = await fetch(pythonAIService, {
            method: 'POST',
            body: formData,
        });

        console.log("Phản hồi từ AI service:", response.status);

        // Chỉ đọc dữ liệu một lần
        if (!response.ok) {
            const errorText = await response.text(); 
            throw new Error(`Dịch vụ AI gặp lỗi: ${errorText}`);
        }

        // Đọc dữ liệu từ JSON response
        const data = await response.json(); 
        const { embedding } = data;

        if (!embedding || !Array.isArray(embedding)) {
            console.error("Embedding không hợp lệ hoặc thiếu:", embedding);
            return res.status(500).json({ message: 'Embedding không hợp lệ từ dịch vụ AI' });
        }
        
        // DEBUG: Kiểm tra độ dài embedding truy vấn
        console.log(`Độ dài Embedding truy vấn: ${embedding.length}`);

        // Tìm kiếm sách trong cơ sở dữ liệu
        const allBooks = await Sach.find({ embedding: { $exists: true } });

        // Kiểm tra nếu không có sách nào có embedding
        if (allBooks.length === 0) {
            console.log("Không tìm thấy sách nào có embedding.");
            return res.status(404).json({ message: 'Không có sách nào có embedding trong cơ sở dữ liệu.' });
        }

        console.log(`Tìm thấy ${allBooks.length} sách có embedding để so sánh.`);

        // So sánh embedding và tính điểm cosine similarity
        const results = allBooks
            .map(book => {
                const bookEmbedding = book.embedding; 
                if (Array.isArray(bookEmbedding) && bookEmbedding.length > 0) {
                    // Cần đảm bảo hai vector có cùng độ dài.
                    if (embedding.length !== bookEmbedding.length) {
                         console.warn(`Cảnh báo: Độ dài embedding không khớp cho sách '${book.tenSach}'`);
                         return null; 
                    }
                    const score = cosineSimilarity(embedding, bookEmbedding);
                    return { book, score };
                }
                return null;
            })
            .filter(result => result !== null) // Lọc các kết quả có score hợp lệ
            .filter(result => result.score >= 0.9)            
            .sort((a, b) => b.score - a.score); // Sắp xếp theo điểm số cosine similarity
            
        // ------------------- THÊM LOG DEBUG RẤT QUAN TRỌNG -------------------
        console.log("--- DEBUG COSINE SCORES & TOP RESULTS (TOP 5) ---");
        const debugResults = results.slice(0, 5).map(r => ({ 
            tenSach: r.book.tenSach, 
            score: r.score.toFixed(4) // In ra 4 chữ số sau dấu phẩy để dễ kiểm tra
        }));
        console.log(debugResults);
        console.log("------------------------------------------");
        // ---------------------------------------------------------------------

        // Ánh xạ lại để lấy top 5 và trả về client
        const finalResults = results
            .slice(0, 5)  
            .map(r => ({
                _id: r.book._id,
                tenSach: r.book.tenSach,
                maSach: r.book.maSach,   
                imagePath: r.book.imagePath,
                score: r.score.toFixed(3),
            }));


        if (finalResults.length === 0) {
            console.log("Không tìm thấy sách trùng khớp với ảnh (Final Results rỗng).");
            return res.status(404).json({ message: 'Không tìm thấy sách nào trùng khớp với ảnh.' });
        }

        // Trả kết quả về cho client
        res.json(finalResults);

    } catch (err) {
        console.error("Lỗi từ Node.js:", err);
        res.status(500).json({ message: 'Lỗi server AI hoặc MongoDB', error: err.message });
    } finally {
        // Xoá file sau khi xử lý xong
        fs.unlink(req.file.path, () => {});
    }
});

module.exports = router;