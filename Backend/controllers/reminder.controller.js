// backend/controllers/reminder.controller.js

const nodemailer = require('nodemailer'); 
// Giả sử các biến môi trường đã được tải (dotenv)

const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_SERVICE } = process.env;

// Khai báo Transporter
const transporter = nodemailer.createTransport({
    host: EMAIL_HOST, 
    port: EMAIL_PORT, 
    secure: false, // Dùng false cho port 587
    service: EMAIL_SERVICE,
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS 
    }
});


exports.sendOverdueReminder = async (req, res) => {
    try {
        const { email, tenSach, noiDung } = req.body; 

        if (!email || !noiDung) {
            return res.status(400).json({ message: 'Thiếu email hoặc nội dung nhắc nhở.' });
        }

        const mailOptions = {
            from: `"${process.env.APP_NAME || 'Hệ thống Thư viện'}" <${EMAIL_USER}>`,
            to: email, 
            subject: `[BOOKVOYAGER] | THÔNG BÁO QUÁ HẠN: Sách " ${tenSach} "`,
            // text: noiDung,
            html: noiDung
        };

        // Gửi mail
        await transporter.sendMail(mailOptions);
        
        res.status(200).json({ message: 'Đã gửi email nhắc nhở thành công.' });
    } catch (error) {
        console.error('Lỗi khi gửi email nhắc nhở:', error);
        res.status(500).json({ message: 'Lỗi Server: Không thể gửi email.' });
    }
};