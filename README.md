# Noel Đại Dương

Cây thông 3D làm từ hàng nghìn hạt sáng, điều khiển bằng cử chỉ và treo ảnh kỷ niệm của bạn. Giao diện và hiệu ứng mang tông xanh biển, xanh băng và ánh cực quang.

**Mở bản trực tiếp:** <https://ngocchin.github.io/noel-dai-duong/>

## Tính năng

- Nắm tay để gom hạt thành cây, mở lòng bàn tay để bung thành ngân hà, chụm ngón tay để đưa một bức ảnh lại gần.
- Dùng chuột hoặc cảm ứng để xoay và thu phóng cây.
- Chọn ảnh hoặc cả thư mục ảnh để treo quanh cây; ảnh được viền ánh băng.
- Lưu khung hình thành ảnh PNG.
- Mỗi lần mở trang sẽ hiện một lời chúc ngẫu nhiên; các vòng sáng dưới gốc cây nhịp theo ánh cực quang.
- Tự giảm số hạt trên thiết bị yếu để giữ chuyển động mượt.
- Camera là tùy chọn. Nếu không dùng được camera, các điều khiển chuột và bàn phím vẫn hoạt động.

## Chạy trên máy

Mở thư mục dự án trong Terminal và chạy máy chủ tĩnh:

```bash
python -m http.server 8000
```

Mở <http://localhost:8000>. Cần chạy qua `localhost` hoặc HTTPS để trình duyệt cho phép dùng camera; không mở `index.html` trực tiếp bằng `file://`.

## Điều khiển

| Thao tác | Kết quả |
| --- | --- |
| Nắm tay ✊ | Gom hạt thành cây thông |
| Mở bàn tay 🖐️ | Bung cây thành ngân hà; di chuyển tay để xoay |
| Chụm ngón tay 🤏 | Đưa một ảnh lại gần |
| Kéo chuột / vuốt | Xoay góc nhìn |
| Lăn chuột / chụm hai ngón | Thu phóng |
| `T` / `S` | Chuyển giữa dạng cây và dạng bung |
| `H` | Ẩn hoặc hiện giao diện |
| `D` | Hiện số liệu nhận diện cử chỉ |
| `Esc` | Đóng hướng dẫn |

Thêm `?demo=1` vào địa chỉ để tự chạy trình diễn. Có thể chọn mức đồ họa với `?quality=high`, `?quality=medium` hoặc `?quality=low`.

## Ảnh của bạn

Dùng nút **Chọn ảnh** hoặc **Chọn thư mục ảnh** trên trang. Bạn cũng có thể đặt ảnh trong `images/` và liệt kê tên tệp trong `images/manifest.json`; thư mục ảnh cá nhân được bỏ qua khi Git theo dõi.

## Công nghệ và ghi công

Dự án dùng Three.js, MediaPipe Tasks Vision và JavaScript thuần, dựa trên [gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo). Mã nguồn được phân phối theo giấy phép MIT; xem [LICENSE](LICENSE).
