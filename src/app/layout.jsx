import './globals.css';

export const metadata = {
  title: 'nrchya — Frontend & PAM Engineer',
  description: 'Portfolio of nrchya, Frontend Developer and PAM Engineer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
