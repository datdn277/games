# 🦉 Bé Tìm Hình

Game 3D giúp trẻ 5–6 tuổi nhận biết và đếm hình (HTML, CSS, Three.js).

## Chạy game

Mở `index.html` bằng trình duyệt. Cần mạng Internet vì Three.js được tải từ jsDelivr.
Hoặc chạy máy chủ nội bộ rồi mở http://localhost:8123

    python3 -m http.server 8123

## Cách chơi (dạy tư duy)

1. **Quan sát, chia nhỏ:** chạm vào mảnh để tìm hình 1 mảnh.
2. **Ghép:** chạm nhiều mảnh để tạo hình lớn. Khay bên dưới nhóm theo số mảnh để bé tìm có thứ tự, không sót, không trùng.
3. **Đếm 1–1:** chạm từng thẻ hình đã tìm, rồi chọn con số.

Nút 💡 gợi ý hình nhỏ nhất còn thiếu. Ba sao: không dùng gợi ý và không chọn sai.
Giọng đọc chỉ phát khi máy có giọng tiếng Việt.

## Thêm màn mới

Sửa `js/levels.js`: khai báo các nét vẽ `[x1, y1, x2, y2]` (trục y hướng lên), đáp án được tự tính.
Màn mới xong thì thêm đáp án đếm tay vào `test/geometry.test.js` và chạy:

    node --test test/*.test.js
