# TH01 — Ứng dụng ghi chú

Ứng dụng ghi chú đa màn hình bằng React Native và Expo: danh sách, xem chi tiết, thêm và sửa ghi chú.

## Chức năng

Đã hoàn thành:
- Danh sách ghi chú hiển thị bằng `FlatList`
- Xem chi tiết một ghi chú
- Thêm ghi chú mới
- Sửa ghi chú đã có
- Không cho lưu khi tiêu đề hoặc nội dung rỗng
- Hiện "Chưa có ghi chú nào" khi danh sách trống
- Component dùng lại: `NoteCard`

Chưa thực hiện:
- Xóa ghi chú
- Lưu ghi chú khi thoát ứng dụng (dữ liệu chỉ nằm trong state)

## Công nghệ

React Native, Expo, JavaScript, `react-native-safe-area-context`

## Cấu trúc thư mục

```
th01-notes/
├── App.js                      # giữ state notes, screen, selectedId và chuyển màn hình
├── package.json
├── README.md
└── src/
    ├── components/
    │   └── NoteCard.js         # thẻ ghi chú dùng lại
    └── screens/
        ├── NotesListScreen.js  # danh sách
        ├── NoteDetailScreen.js # chi tiết
        └── NoteFormScreen.js   # thêm và sửa
```

`App.js` giữ ba trạng thái: `notes`, `screen` (`'list'`, `'detail'`, `'form'`) và `selectedId`. Các màn hình con nhận dữ liệu và hàm qua props, không dùng thư viện điều hướng.

## Cách chạy

```
npm install
npx expo start
```

Quét mã QR bằng Expo Go trên điện thoại.

## Tự kiểm thử

Môi trường đã thử: điện thoại Android, Expo Go, kết nối tunnel.

- Chạy ứng dụng trên điện thoại: PASS
- Chạm vào từng ghi chú, ứng dụng nhận đúng id của ghi chú đó (kiểm tra bằng `console.log`): PASS

Các tình huống còn lại (thêm, sửa, chặn nhập rỗng) chưa ghi nhận kết quả kiểm thử.

## Ghi chú thực hành với PLAI

- Vấn đề gặp: ứng dụng hiện giao diện nhưng chạm vào ghi chú không có phản ứng.
- Cách xử lý: em thêm `console.log` vào hàm `openNote` để kiểm tra, thấy id được truyền đúng (1 và 2), nên hiểu nguyên nhân là hàm chưa có logic. Sau đó em tự viết `setSelectedId` và `setScreen` để mở màn hình chi tiết.