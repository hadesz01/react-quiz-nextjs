import "./globals.css";

export const metadata = {
  title: "Quiz Practice",
  description: "Luyện tập trắc nghiệm và xem giải thích đáp án",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
