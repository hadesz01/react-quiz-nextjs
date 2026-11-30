# React Quiz — Next.js

Ứng dụng được chuyển từ React + Vite sang Next.js App Router, giữ nguyên phần logic quiz và dữ liệu JSON.

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Deploy lên Vercel

1. Đẩy toàn bộ project này lên một GitHub repository.
2. Vào https://vercel.com/new và import repository.
3. Framework Preset chọn **Next.js** (Vercel thường tự nhận diện).
4. Build Command để mặc định `next build`, Output Directory để mặc định.
5. Nhấn Deploy.

## Thêm bộ đề

- Thêm ID vào mảng `datasets` trong `public/res/manifest.json`.
- Thêm `question_ID.json`, `answer_ID.json`, `resionable_ID.json` vào `public/res/`.

Tiến độ và theme vẫn được lưu trong localStorage của trình duyệt, không đồng bộ giữa các thiết bị.
