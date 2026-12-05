# thamkhuynhhoa-rz
# Thẩm Khuynh Hòa — Hồ Sơ Giới Thiệu Nhân Vật (Bắc Kinh Cuối Đông)

Website giới thiệu nhân vật Thẩm Khuynh Hòa tại địa chỉ:
`https://vennelwyn-del.github.io/thamkhuynhhoa-rz/`

## Hướng dẫn thay thế link, ảnh, video và nhạc

Bạn chỉ cần mở file `js/data.js` và chỉnh sửa các đường dẫn tại mục `SITE_CONFIG`:

1. **Link website chính Báo Ứng:** Cập nhật trường `links.mainWebsiteBaoUng`.
2. **Link chatbot Google AI Studio:** Cập nhật trường `links.aiStudioChatbot`.
3. **Video nền (hiển thị xuyên suốt Gate và trang chính):** Chỉnh đường dẫn `media.bgVideoUrl` (có thể dùng file `.mp4` đặt trong `assets/Chars/ThamKhuynhHoa/` hoặc link video trực tiếp).
4. **Ảnh nhân vật, ảnh sườn xám, gallery và ảnh NPC:** Điền đường dẫn ảnh cục bộ hoặc URL ảnh online vào các trường `image` / `avatar` tương ứng trong `js/data.js`.
5. **Nhạc cho Radio:** Thêm danh sách bài hát (`.mp3` hoặc link audio trực tiếp) vào mảng `playlist` trong `js/data.js`.