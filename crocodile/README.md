# Cá sấu so sánh số

Bé đếm cá rồi chạm vào đàn đông hơn, kéo cá sấu về phía đó hoặc chọn dấu. Miệng cá sấu mở về số lớn hơn. Khi hai đàn bằng nhau, bé chọn dấu `=` để cá sấu khép miệng. Có thể dùng phím mũi tên trái, phải hoặc các phím `>`, `<`, `=`.

- Mỗi màn có hai câu lớn hơn, hai câu bé hơn và một câu bằng nhau. Ba màn lần lượt dùng các số từ 1 đến 5, 7 và 10.
- Khi bé chọn sai, từng cặp cá ở hai bên mờ dần, những con còn dư được làm nổi bật. Bé có thể thử lại và vẫn nhận sao.
- Khi bé chọn đúng đàn đông hơn, cá sấu bơi đến đàn cá, há miệng rồi đớp một con. Nước bắn lên ở vị trí đớp cá và gợn sóng lan ra. Khi cá sấu trở về giữa, đàn cá lại hiện đủ số ban đầu để bé kiểm tra kết quả. Nếu hai bên bằng nhau, cá sấu ở giữa và khép miệng. Nét sáng theo hai hàm giúp bé nhận ra dấu tương ứng.
- Nút Màn cho phép chọn lại khoảng số. Nút loa bật hoặc tắt hiệu ứng âm thanh. Nút dấu hỏi mở ví dụ.

## Chạy trò chơi

Mở trực tiếp `crocodile/index.html` hoặc chọn trò chơi từ trang chủ Games. Không cần kết nối mạng. Để chạy bản phát triển, từ thư mục Games dùng `python3 -m http.server 5183 --bind 127.0.0.1` rồi truy cập [trang game](http://127.0.0.1:5183/crocodile/).

## Mô hình và tài nguyên

- `crocodile.js` dựng cá sấu hoạt hình toàn thân bằng Three.js. Thân và đuôi uốn theo 41 khớp. Bốn chân, đầu, mắt và hai hàm chuyển động độc lập. `splash.js` vẽ tia nước, giọt nước và vòng sóng khi hai hàm khép lại.
- Mô hình cũ `assets/crocodile.glb` của [jeremy](https://poly.pizza/m/fnUp2MrGjmr) (CC BY 3.0) được giữ lại và không được tải khi chơi.
- Bản HTTP nhập trực tiếp mã nguồn. Bản mở từ tệp dùng `vendor/crocodile.bundle.js` để tránh giới hạn nhập mô-đun của trình duyệt. Sau khi sửa mô hình, chạy lệnh bên dưới trong thư mục `crocodile` để đồng bộ bản mở trực tiếp.
- Trình duyệt thiếu WebGL 2 dùng bốn ảnh kết xuất của cùng nhân vật trong `assets` gồm `front.png`, `glide.png`, `side.png` và `closed.png`. Khi thiết bị bật chế độ giảm chuyển động, trò chơi chuyển thẳng đến tư thế so sánh. Dấu so sánh và cách chơi vẫn giữ nguyên.
- [Phông Baloo 2](fonts/Baloo-LICENSE.txt) hỗ trợ tiếng Việt. [Cảnh đầm nước](assets/lagoon.jpg) và [cá vàng](assets/fish.png) được tạo bằng ImageGen tích hợp. Xem [mô tả tạo ảnh](ART.md).

```sh
bun tools/build-offline.mjs
```

## Kiểm thử

Cần Node.js, Playwright và Chromium để chạy kiểm thử. Từ thư mục Games, chạy một trong hai lệnh sau. Lệnh thứ hai cần máy chủ cục bộ đang chạy. Bài kiểm thử chơi đủ 15 câu, kiểm tra số cá, chuyển động bơi và đớp cá trên màn hình ngang và dọc, thời điểm nước bắn, hướng mở miệng, dấu, gợi ý khi sai, tổng sao và chuyển màn.

```sh
node crocodile/tests/play.cjs
node crocodile/tests/play.cjs http://127.0.0.1:5183/crocodile/
```
