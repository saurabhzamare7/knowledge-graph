import "./globals.css";

export const metadata = {
  title: "Knowledge Graph",
  description: "Personal Knowledge Graph Viewer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}