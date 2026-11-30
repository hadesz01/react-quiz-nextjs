# React Quiz - Next.js

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Kiểm tra production build

```bash
npm run build
npm run start
```

## Cấu trúc chính

```text
app/
  layout.jsx       # Khung HTML chung của toàn bộ ứng dụng
  page.jsx         # Trang chủ tại URL /
  globals.css      # CSS toàn cục

components/
  QuizApp.jsx      # Component điều phối state và logic làm bài
  quiz/
    QuizHeader.jsx
    ParticipantCard.jsx
    TimerCard.jsx
    WelcomePanel.jsx
    SummaryPanel.jsx
    QuizQuestion.jsx

public/res/
  manifest.json
  question_1.json
  answer_1.json
  resionable_1.json
```

## Nguyên tắc tổ chức

- `app/layout.jsx` là root layout. Next.js tự truyền nội dung của route hiện tại vào prop `children`.
- `app/page.jsx` là trang `/`; hiện tại trang này render `<QuizApp />`.
- `components/QuizApp.jsx` quản lý dữ liệu, state và logic nghiệp vụ.
- Các component trong `components/quiz/` chủ yếu nhận props và hiển thị từng phần giao diện.
- Dữ liệu JSON trong `public/res/` được truy cập bằng URL `/res/...`.

## Thêm bộ đề

Thêm các file theo đúng quy ước, ví dụ `question_2.json`, `answer_2.json`, `resionable_2.json`, sau đó thêm `2` vào mảng `datasets` trong `public/res/manifest.json`.
