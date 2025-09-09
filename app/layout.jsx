export const metadata = {
  title: "Deepfake Awareness Hub",
  description: "What deepfakes are, how to spot them, and a detector you can try on any image.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
