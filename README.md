# Về Nhà Thôi Friend

Game 3D về chuyến về quê ăn Tết từ Sài Gòn tới Cà Mau. Đây là bản demo bối cảnh: đi được qua 6 tỉnh, có bản đồ lớn và bản đồ nhỏ, chưa có nhiệm vụ.

## Chạy trên máy

Game dùng module JavaScript nên phải mở qua một máy chủ nhỏ, bấm đúp vào `index.html` sẽ không chạy. Cần có mạng để tải thư viện Three.js và phông chữ.

- VS Code: cài tiện ích Live Server, bấm chuột phải vào `index.html`, chọn "Open with Live Server".
- Hoặc có Node.js: chạy `npx serve` trong thư mục này rồi mở địa chỉ hiện ra.

## Điều khiển

| Phím | Việc |
| --- | --- |
| W A S D | Đi hoặc lái xe |
| Shift | Chạy |
| E | Lên, xuống xe hoặc ghe |
| C | Đổi anh N, chị H |
| M | Mở, đóng bản đồ lớn |
| Kéo chuột, lăn chuột | Xoay, phóng góc nhìn |

## Các tệp

- `index.html`: giao diện
- `js/main.js`: điều khiển, máy quay, xe, bản đồ nhỏ
- `js/kit.js`, `js/props.js`, `js/parts.js`: bộ khối dựng nhà, cây, cầu, ghe
- `js/people.js`: nhân vật và xe
- `js/saigon.js`, `longan.js`, `tiengiang.js`, `cantho.js`, `baclieu.js`, `camau.js`: từng tỉnh
- `js/links.js`: cổng nối đường giữa các tỉnh
- `js/map.js`: bản đồ lớn Việt Nam
- `js/vietnam.js`: thông tin 34 tỉnh thành
- `js/geo.js`, `js/relief.js`: bờ biển, đường, ranh giới và độ cao
- `js/benxe.js`: bến xe Miền Tây

Bản đồ tổng thể dùng dữ liệu bờ biển, sông, đường của Natural Earth (phạm vi công cộng).
Độ cao địa hình: Terrain Tiles (Mapzen) trên AWS Open Data. Ranh giới tỉnh chỉ gần đúng, dùng cho game.
