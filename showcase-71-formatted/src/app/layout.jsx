import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'TECH STORE',
  description: 'Витрина магазина электроники'
};

export default function Layout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <Link href="/">TECH STORE</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
