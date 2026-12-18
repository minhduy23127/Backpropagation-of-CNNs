# Backpropagation trong CNN

Bài trình chiếu 57 trang, 9 phần, tỷ lệ 16:9. Có thể mở trực tiếp bằng Microsoft Edge, Chrome hoặc Firefox. Các hình minh họa, công thức và phông chữ đều nằm trong thư mục dự án.

## Đưa lên GitHub Pages

1. Giải nén gói ZIP và mở thư mục chứa `index.html`.
2. Tạo hoặc mở repository dành cho bài trình chiếu trên GitHub. Nếu dùng GitHub Free, bạn có thể tạo repository công khai.
3. Chọn **Add file → Upload files**. Kéo `index.html`, `style.css`, `player.js`, `README.md` và cả thư mục `assets` vào cùng một lần, sau đó chọn **Commit changes**. Kiểm tra `index.html` nằm ngay ở thư mục gốc của nhánh `main`.
4. Mở **Settings → Pages**. Trong **Build and deployment**, chọn **Deploy from a branch**, chọn `main` và `/ (root)`, sau đó bấm **Save**.
5. Khi triển khai xong, mở đường dẫn trong **Settings → Pages**. Với repository dự án thông thường, địa chỉ có dạng `https://ten-tai-khoan.github.io/ten-repository/`.

Xem [hướng dẫn về nguồn xuất bản của GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Nếu dùng Git trong terminal

Với repository trống trên GitHub, mở terminal tại thư mục vừa giải nén. Thay `TEN_TAI_KHOAN` và `TEN_REPO` bằng thông tin của bạn.

```sh
git init -b main
git add index.html style.css player.js assets README.md
git commit -m "Thêm bài trình chiếu Backpropagation trong CNN"
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_REPO.git
git push -u origin main
```

Sau khi push, bật Pages theo bước 4 ở trên. Nếu bạn đã clone repository, chỉ cần chép các file vào thư mục đã clone, sau đó chạy `git add`, `git commit` và `git push`.

## Điều khiển

| Thao tác | Chức năng |
| --- | --- |
| →, Space, Page Down | Trang sau |
| ←, Shift + Space, Page Up | Trang trước |
| Home, End | Mở trang đầu hoặc cuối |
| M | Mở mục lục 9 phần |
| G hoặc bấm vào số trang | Xem tất cả các trang. Nhập số trang hoặc từ khóa, có thể gõ không dấu, rồi nhấn Enter |
| F | Bật hoặc tắt chế độ trình chiếu toàn màn hình |
| Esc | Đóng bảng chọn trang hoặc thoát toàn màn hình |
| Ctrl + P | In toàn bộ bài hoặc lưu thành PDF |

Bấm vào vùng bên trái của slide để lùi, bấm phần còn lại để tiến. Trên điện thoại, xoay ngang và vuốt sang trái hoặc phải. Khi thanh điều khiển tự ẩn, di chuyển chuột hoặc chạm gần cạnh dưới màn hình để hiện lại. Nếu trình duyệt không hỗ trợ toàn màn hình, phím F sẽ ẩn thanh điều khiển trong phạm vi cửa sổ.

Để gửi đường dẫn đến một trang cụ thể, thêm `#slide-23` vào cuối URL hoặc sao chép địa chỉ sau khi chuyển tới trang đó.

## Chỉnh sửa bài

- Mỗi trang là một phần tử `<section>` trong `index.html`. Tìm `id="slide-23"` để sửa trang 23. Vị trí các đối tượng tính theo khung 1920 × 1080 px.
- `style.css` quy định phông chữ, màu sắc, thanh điều khiển và chế độ in. `player.js` xử lý chuyển trang, toàn màn hình và tìm kiếm.
- `assets/math` chứa các công thức SVG. Công thức LaTeX tương ứng nằm trong thuộc tính `alt` của mỗi thẻ ảnh.
- `assets/charts` chứa biểu đồ SVG. Chẳng hạn, `p45-7.svg` và `p45-8.svg` lần lượt là biểu đồ loss và accuracy ở trang 45.
- `assets/icons` và `assets/fonts` chứa các biểu tượng và phông chữ. Giữ nguyên tên thư mục và chữ hoa, chữ thường khi đưa lên GitHub.

## Ghi chú về bản web

Bản web đánh số liên tục từ 1 đến 57, cập nhật liên kết mục lục và dùng chuyển cảnh mờ ngắn. Các nhãn kích thước W và dL/dW ở trang 14, 25 và 26 được chỉnh thành 3×4. Trang 23 dùng xác suất đúng lớp trong công thức L = −ln(0,19) ≈ 1,66. Trang 26 chỉnh cách viết Unflatten và chú thích đường truyền gradient.

Biểu đồ được dựng lại từ hình minh họa và công thức. Một số nhãn trục đã được làm rõ. Các điểm trên đường huấn luyện ở trang 42 và 45 là giá trị xấp xỉ theo hình gốc. Hãy dùng lịch sử huấn luyện gốc nếu cần trích số liệu theo từng epoch. Các tỉ lệ tổng kết của FER2013 được giữ theo bài gốc.

Phông chữ Carlito, Noto Serif và CodeMono (bản rút gọn của Liberation Mono) dùng giấy phép [SIL Open Font License](assets/fonts/LICENSE.txt). Biểu tượng [Font Awesome Free](https://fontawesome.com/) của Fonticons, Inc. theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
