# Đôi mắt thần kỳ

**Magic Cube Explorer 3D · Look From Above!** là trò chơi tiếng Việt cho trẻ 5–6 tuổi. Bé cùng cú Bobo quan sát công trình bằng khối lập phương, dự đoán hình nhìn từ trên, rồi đổi góc để tự kiểm chứng.

## Chạy trên máy

Dùng Node.js 20.19+ (nhánh 20) hoặc 22.12+.

```sh
cd look-from-above
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal. Chạy `npm test` để kiểm thử logic, `npm run build` để tạo trang tĩnh trong `look-from-above/static/`, hoặc `npm run preview` để chạy thử bản build.

Để mở từ menu kho trò chơi, chạy `python3 -m http.server 8080` tại thư mục gốc của repo, truy cập `http://127.0.0.1:8080` rồi chọn **Đôi mắt thần kỳ**. Build lại sau khi sửa mã nguồn để cập nhật bản mà menu mở.

## Hướng dẫn cho bé chưa biết đọc

Lần đầu bấm **Chơi ngay**, Bobo làm mẫu trong khoảng 22 giây. Bé thấy hai khối đặt cạnh nhau, rồi khối đỏ được nhấc lên đặt trên khối xanh. Bobo đổi góc nhìn và làm trong suốt khối trên để bé thấy khối dưới vẫn còn. Nút tam giác cho phép bỏ qua. Nút hình phim **Xem mẫu** trên trang chính phát lại đoạn này rồi vào màn đầu.

- Bàn tay chỉ nơi cần chạm. Ở câu dự đoán, tất cả phương án đều được làm nổi như nhau.
- Bài tô đầu tiên có ô màu di chuyển từ mô hình sang lưới. Bài tiếp theo để bé tự thử trước. Khi bé dừng khoảng 10 giây ở một bước học, Bobo nhắc một lần nếu đã nói xong.
- Chạm Bobo hoặc hình loa cạnh câu hỏi để nghe lại. Nút loa trên cùng bật hoặc tắt âm thanh chung. Tắt tiếng vẫn giữ hướng dẫn trực quan. Chế độ giảm chuyển động của thiết bị chuyển minh họa sang từng tư thế tĩnh.

## Cách chơi

Chọn **Chơi ngay** để vào màn đầu tiên chưa hoàn thành, **Chọn màn** để chơi lại bất kỳ bài nào hoặc **Tự xây** để thử ý tưởng riêng. Bé có thể kéo mô hình để xoay và bấm **Nhìn nghiêng** để quay về hướng ban đầu. Sau khi bay lên, kéo thanh góc nhìn để quan sát các mặt bên khuất dần. Cạnh ghi **Phía trước** luôn ứng với hàng dưới cùng của hình trên lưới.

| Màn | Bé khám phá gì? |
| --- | --- |
| 1 · Mặt nào ở trên? | Chạm mặt trên và mặt bên, đoán màu rồi đếm ô. Ba khối xếp thành hai cột chỉ hiện hai ô khi nhìn thẳng xuống. |
| 2 · Tô ô màu | Bay lên, chọn màu và tô các ô tương ứng. Ô trống trên bàn cũng để trống trên hình. Dùng **Trống** để xóa một ô. |
| 3 · Bay lên nhìn từ trên | Chọn hình để bay lên và đối chiếu. Viền đỏ chỉ chỗ cần sửa. |
| 4 · Bí mật khối bị che | Dự đoán rồi bật **Nhìn xuyên khối**. Chạm vào cột để so sánh từng tầng với ô màu duy nhất nhìn thấy từ trên. |
| 5 · Thám tử nhí | Tìm đúng hình khi công trình có nhiều tầng, khoảng trống và các mặt khác màu. |
| 6 · Kiến trúc sư nhí | Xây tự do trên bàn 5 × 5 bằng năm màu, tối đa ba tầng. Chạm mô hình hoặc lưới để xếp, bớt, đổi màu và chuyển khối. |

Trong **Tự xây**, bấm **Mẫu** để thử hình trái tim. Bấm **Đổi mẫu** để chuyển sang máy bay, bông hoa rồi quay về xây tự do. Các ô có dấu cộng cần thêm khối, ô viền đỏ cần để trống. Đổi mẫu giữ nguyên công trình. Bé tự chọn màu và chiều cao. Khi hình đã khớp, hãy thử thêm một khối lên cột có sẵn rồi chuyển nó sang ô trống và so sánh hai kết quả.

Cảnh 3D cần WebGL 2. Lời hướng dẫn tiếng Việt đã có sẵn trong `public/voice/`. Nếu trình duyệt không phát được tệp M4A, game thử dùng giọng Việt của Web Speech API cho từng lời nhắc. Đoạn làm mẫu vẫn chạy theo thời gian khi không phát được tiếng.

Trình duyệt lưu tiến độ, sao, âm thanh và công trình gần nhất trên thiết bị. Mỗi câu chỉ tặng sao một lần. **Dọn bàn** có thể được hoàn tác trong phiên chơi.

## Chỉnh lời thoại

Các câu nằm trong `src/lines.json`. Để tạo lại bản thu tổng hợp trên macOS có giọng Linh, chạy `python3 scripts/voices.py`, rồi `npm run build`. Kịch bản dùng `say` và `afconvert`, đồng thời ghi các mốc thời gian cho đoạn mẫu vào `src/story-times.json`. Chạy game không cần các công cụ này.
