// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const nodemailer = require('nodemailer');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const sachRoutes = require('./routes/bookRoutes');
const nhaXuatBanRoutes = require('./routes/publisherRoutes');
const theoDoiMuonSachRoutes = require('./routes/borrowRoutes');
const nhanVienRoutes = require('./routes/staffRoutes');
const docGiaRoutes = require('./routes/userRoutes');
const tacGiaRoutes = require('./routes/authorRoutes');
// const apiRouter = require('./routes/api');
const reminderController = require('./controllers/reminder.controller');
const searchRoutes = require('./routes/searchRoutes');

const app = express();


// Connect Database
connectDB();

// Middleware
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173', // Đảm bảo frontend đang chạy trên cổng này
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, // Nếu bạn cần gửi cookies hoặc session
};

app.use(cors(corsOptions));


app.use(express.json());



// Routes

app.use('/api/search-by-image', searchRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/sach', sachRoutes);
app.use('/api/nhaxuatban', nhaXuatBanRoutes);
app.use('/api/muonsach', theoDoiMuonSachRoutes);
app.use('/api/nhanvien', nhanVienRoutes);
app.use('/api/docgia', docGiaRoutes);
app.use('/api/tacgia', tacGiaRoutes);
// app.use('/api/guimail', apiRouter);
app.post('/api/reminders/send-email', reminderController.sendOverdueReminder);
// static (dist)
app.use(express.static('dist'));
app.use('/uploads', express.static('uploads'));
// Serve the frontend application
app.get('*', (req, res) => {
  res.sendFile(__dirname + '/dist/index.html');
});




app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Thiếu thông tin bắt buộc.' });
  }

  try {
    // Tạo transporter với Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Gmail
        pass: process.env.EMAIL_PASS  // Mật khẩu ứng dụng (App Password)
      }
    });



    
    const formattedMessage = message
      .trim()
      .replace(/\n/g, '<br>'); // giữ định dạng dòng đẹp trong HTML email

    const mailOptions = {
      from: email,
      to: process.env.EMAIL_TO,
      subject: `[BOOKVOYAGER]  |  Mail Liên Hệ Từ Độc Giả ${name} với chủ đề " ${subject} "`,
      html: `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Liên hệ từ người dùng</title>
    </head>
    <body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
      <div style="max-width:600px;margin:20px auto;background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.12);">
        <div style="background:linear-gradient(135deg,#6a11cb 0%,#2575fc 100%);padding:30px;color:#fff;text-align:center;">
          <h1 style="margin:0;font-size:26px;">📚 Thư Viện Sách <span style="color:#ffd700;">BookVoyager</span></h1>
          <p style="margin:8px 0 0;font-size:16px;">Bạn vừa nhận được một tin nhắn mới từ độc giả</p>
        </div>
        <div style="padding:30px;color:#333;background:#fff;">
          <h2 style="font-size:20px;border-bottom:2px solid #2575fc;padding-bottom:10px;margin-top:0;">Thông tin liên hệ</h2>
          <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:15px;">
            <tr style="background:#f9f9fb;">
              <td style="padding:12px 15px;font-weight:bold;width:120px;">👤 Tên</td>
              <td style="padding:12px 15px;">${name}</td>
            </tr>
            <tr>
              <td style="padding:12px 15px;font-weight:bold;background:#f9f9fb;">📧 Email</td>
              <td style="padding:12px 15px;">${email}</td>
            </tr>
            <tr style="background:#f9f9fb;">
              <td style="padding:12px 15px;font-weight:bold;">📌 Chủ đề</td>
              <td style="padding:12px 15px;">${subject}</td>
            </tr>
          </table>

          <h3 style="font-size:18px;margin-bottom:12px;color:#2575fc;">📝 Nội dung tin nhắn</h3>
            <div style="background: #f1f5ff; padding: 20px; border-radius: 10px; color: #555; font-size: 15px; line-height: 1.6;">
              ${formattedMessage}
            </div>
          </div>
          <div style="background: #f7f9fc; color: #999; font-size: 13px; text-align: center; padding: 15px; border-top: 1px solid #e1e4e8;">
            &copy; ${new Date().getFullYear()} Thư Viện Sách BookVoyager. Đây là email tự động, vui lòng không phản hồi lại.
          </div>
        </div>
        </body>
    </html>
      `
    };


    // Gửi mail
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Gửi email thành công!' });
  } catch (error) {
    console.error('Lỗi gửi mail:', error);
    res.status(500).json({ error: 'Gửi email thất bại.' });
  }
});



// Khởi chạy server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});