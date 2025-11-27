export const metadata = { title: 'Video Automation Dashboard', description: 'Automate trend-to-video workflow' };

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
