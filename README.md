# Jollibee Vietnam — Website Frontend

Website frontend tĩnh mô phỏng trải nghiệm cửa hàng Jollibee Việt Nam. Dự án gồm các trang giới thiệu, thực đơn, giỏ hàng và giao diện quản trị; được xây dựng bằng HTML, CSS và JavaScript thuần.

## Tổng quan

- **Giao diện khách hàng:** trang chủ, giới thiệu thương hiệu, thực đơn, khuyến mãi, dịch vụ, tin tức, liên hệ, đăng ký, đăng nhập và giỏ hàng.
- **Thực đơn:** các trang món ngon, burger/cơm, gà giòn, gà sốt cay, mì Ý, phần ăn phụ, thức uống và món tráng miệng.
- **Giao diện quản trị:** đăng nhập quản trị, tổng quan, thống kê, quản lý sản phẩm, đơn hàng và tài khoản.
- **Tương tác phía trình duyệt:** carousel trang chủ và menu điều hướng trên thiết bị nhỏ.
- **Tài nguyên:** ảnh giao diện và sản phẩm trong `img/`; font và một số hình ảnh, biểu tượng được tải từ các dịch vụ bên ngoài.

> Đây là dự án frontend tĩnh phục vụ học tập/trình diễn. Kho mã không bao gồm backend, cơ sở dữ liệu, xử lý tài khoản/đơn hàng hay tích hợp thanh toán. Các thông tin trên trang quản trị là nội dung giao diện tĩnh, không được lưu hoặc cập nhật.

## Công nghệ

- HTML5
- CSS3
- JavaScript thuần (Vanilla JavaScript)
- VS Code Live Server để chạy máy chủ phát triển cục bộ

Không cần cài đặt package hoặc chạy bước build.

## Chạy dự án

1. Mở thư mục dự án trong Visual Studio Code.
2. Cài extension **Live Server** nếu máy chưa có.
3. Mở `html/index.html`, nhấn chuột phải và chọn **Open with Live Server**.
4. Mặc định Live Server được cấu hình sử dụng cổng `5501` trong `.vscode/settings.json`.

Nên chạy qua máy chủ cục bộ thay vì mở file HTML trực tiếp, để các đường dẫn tài nguyên và hành vi lưu trữ phía trình duyệt hoạt động nhất quán.

## Các trang chính

### Cửa hàng và nội dung

| Trang | Tệp |
| --- | --- |
| Trang chủ | `html/index.html` |
| Giới thiệu Jollibee | `html/ve_jollibee.html` |
| Danh mục thực đơn | `html/monngonphaithu.html` |
| Burger / cơm | `html/burgercom.html` |
| Gà giòn vui vẻ | `html/gagionvuive.html` |
| Gà sốt cay | `html/gasotcay.html` |
| Mì Ý Jolli | `html/myyjolli.html` |
| Phần ăn phụ | `html/phananphu.html` |
| Thức uống | `html/thucuong.html` |
| Món tráng miệng | `html/trangmieng.html` |
| Khuyến mãi | `html/khuyenmai.html` |
| Dịch vụ | `html/dichvu.html` |
| Tin tức | `html/tintuc.html` |
| Liên hệ | `html/lienhe.html` |
| Đăng nhập khách hàng | `html/dangnhap.html` |
| Đăng ký tài khoản | `html/dangky.html` |
| Giỏ hàng | `html/giohang.html` |

### Quản trị

| Trang | Tệp |
| --- | --- |
| Đăng nhập quản trị | `html/admindangnhap.html` |
| Tổng quan | `html/quantri.html` |
| Thống kê | `html/thongke.html` |
| Quản lý sản phẩm | `html/qlsanpham.html` |
| Quản lý đơn hàng | `html/qldonhang.html` |
| Quản lý tài khoản | `html/quanlytaikhoan.html` |

## Cấu trúc thư mục

```text
.
├── .vscode/
│   └── settings.json
├── css/                         # Stylesheet theo từng trang
├── html/                        # Toàn bộ trang HTML
├── img/                         # Banner và hình nền dùng trong dự án
├── js/                          # Các tệp JavaScript hiện có
└── README.md
```

Các trang HTML dùng đường dẫn tương đối đến stylesheet trong `css/`, script trong `js/` và ảnh trong `img/`. Các liên kết giữa các trang trong `html/` dùng tên trang tương đối.

## JavaScript và dữ liệu mẫu

JavaScript chỉ phục vụ tương tác giao diện:

- `js/java.js`: chuyển banner trên trang chủ.
- `js/navigation.js`: mở/đóng menu trên màn hình nhỏ và menu con thực đơn.

Giỏ hàng, đăng nhập, biểu mẫu và các trang quản trị hiện chỉ là giao diện; chúng không thực hiện lưu trữ hay xử lý dữ liệu.

## Tài nguyên bên ngoài

Một số trang tải font, biểu tượng hoặc ảnh từ Internet (ví dụ Google Fonts, Font Awesome và nội dung từ Jollibee). Các tài nguyên này cần có kết nối mạng và có thể thay đổi theo nguồn cung cấp.
