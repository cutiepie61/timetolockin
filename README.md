# Hộ Chiếu Ngôn Ngữ

Web học ngôn ngữ (Trung, Nhật, Hàn, Anh, Tây Ban Nha, Pháp, Việt) thân thiện với người học có ADHD.

- `index.html`: toàn bộ app, mở trực tiếp bằng trình duyệt hoặc qua GitHub Pages.
- `strokes.json`: dữ liệu thứ tự nét cho các chữ Hán trong app, chỉ tải khi mở bảng viết. Nếu thiếu file này, app tải từng chữ từ jsdelivr.

Thứ tự nét dùng thư viện [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT). Dữ liệu nét lấy từ [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data), dựa trên phông Arphic, theo giấy phép Arphic Public License (xem `ARPHICPL.TXT`). Nét của một số chữ Hán kiểu Nhật lấy từ [animCJK](https://github.com/parsimonhi/animCJK) (LGPL, Arphic Public License). Chữ ở chế độ "Dễ đọc" là [Nunito](https://github.com/googlefonts/nunito) (SIL Open Font License 1.1).
