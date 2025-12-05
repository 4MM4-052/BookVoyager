// frontend/src/store/modules/contact.js
import axios from 'axios'; // hoặc dùng EmailJS tùy cách bạn muốn gửi

export default {
  namespaced: true,

  actions: {
    async addNewContact(_, payload) {
      // Giả sử bạn có API gửi liên hệ tại đây
      try {
        await axios.post('https://your-api.com/api/contact', payload);
        // hoặc nếu dùng EmailJS thì thay axios bằng emailjs.send()
      } catch (error) {
        console.error('Lỗi khi gửi liên hệ:', error);
        throw error;
      }
    }
  }
};
