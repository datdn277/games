# Máy Lắp Tiếng Việt

Game ghép 25 tiếng cho trẻ 5–8 tuổi. Mở từ kho game qua HTTP hoặc chạy riêng với Node.js 20.19+ hoặc 22.12+.

```sh
npm install
npm run dev
npm test
npm run build
```

Bản dựng trong `dist/` dùng đường dẫn tương đối. Đặt thư mục game bên cạnh trang kho game để nút quay lại trỏ tới `../index.html`. Khi phục vụ mã nguồn trực tiếp qua HTTP, trình duyệt tải các module, font và WAV trong `src/`.

## Chơi cùng bé

- Chọn **Nhìn chữ** hoặc **Luyện nghe**. Chế độ nghe giấu chữ đến khi ghép đúng. Lượt đầu tiên cần thao tác của người chơi để bật âm thanh.
- Chọn mức độ hoặc mở một tiếng cụ thể trong cùng menu. Đường dẫn `?tieng=đèn` và `?tieng=chó` mở ngay hai bài mẫu.
- Chạm hoặc kéo mảnh vào khe. Có thể dùng Tab và Enter. Chạm khe đã ghép để nghe lại. Chạm khe trống để nghe gợi ý cho phần đó.
- **Gợi ý** chỉ phần đầu tiên còn thiếu hoặc cần sửa. **Đánh vần** đọc mẫu và làm sáng từng phần. **Nghe lại** đọc trơn cả tiếng. Các nút yêu cầu nghe sẽ bật lại loa.
- **Kiểm tra** đánh dấu phần cần sửa. Ghép đúng được một sao, mỗi năm sao mở một hình trong hộp quà. Điểm và bộ sưu tập tính trong phiên chơi và đặt lại khi tải lại trang.

## Giọng đọc và kiểm tra nội dung

Game dùng một bản tổng hợp giọng Linh tiếng Việt, chưa được giáo viên thẩm định. Web Audio phát các đoạn trong `src/voice.wav` theo vị trí và độ dài ghi trong `src/cues.js`. Khi tải hoặc giải mã lỗi, game thông báo, hiện chữ và cho thử lại. Không chuyển qua giọng mặc định của thiết bị.

- `src/pronunciation.js` là nơi quy định âm đọc dùng chung cho các mảnh, gợi ý và đánh vần. Ví dụ, đ đọc đờ, ch đọc chờ, c và k cùng ghi âm cờ. Tham khảo [phân biệt tên chữ và âm ở tiểu học của ĐH Sư phạm TP.HCM](https://phgialai.hcmue.edu.vn/Article/Detail/731) và [bài dạy tiếng chó](https://giaoan.edu.vn/giao-an-cac-mon-lop-1-tuan-5-nam-hoc-2021-2022-nguyen-thi-thanh-mai-10366/).
- Tiếng **áo** ghép vần ao và dấu sắc. Thanh ngang không có ô dấu. **Cặp** dùng vần ăp, phân biệt với ap trong **cạp**.
- Với **bút**, **cặp**, **vịt**, game đọc vần ngắn bằng mẫu út, ắp, ít, sau đó đọc tên dấu và tiếng hoàn chỉnh. Đây là cách đọc rút gọn để tránh tổng hợp các chuỗi không mang thanh như “but”, “căp”, “vit”. Ký tự trên mảnh vần vẫn là ut, ăp, it.
- Khi sửa `src/data.js`, kiểm tra cả phương án nhiễu. Thêm hình vào `src/pictures.js`. Để tạo lại WAV và bảng mốc, chạy `python3 scripts/voices.py` trên macOS có giọng Linh. Giữ hai tệp đồng bộ. Chạy `npm test`, rồi nghe thử từng mảnh và cả bài. Kiểm thử tự động xác nhận ánh xạ và dữ liệu âm thanh, không đánh giá ngữ âm.

Font Nunito được đóng gói kèm giấy phép trong `src/fonts/OFL.txt`.
