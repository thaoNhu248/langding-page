import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScrollWise | TikTok Cho Tri Thức",
  description: "Biến chứng nghiện lướt màn hình thành thói quen học tập với các nội dung tri thức siêu ngắn do AI tạo ra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-[#00E676] selection:text-black">
        {children}
      </body>
    </html>
  );
}
