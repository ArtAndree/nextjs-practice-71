import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Товар не найден</h1>
      <Link className="back" href="/">Вернуться в каталог</Link>
    </>
  );
}
