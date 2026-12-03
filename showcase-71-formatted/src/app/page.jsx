import Link from 'next/link';
import Image from 'next/image';
import products from './data';

export default function Page() {
  let cards = products.map(product => {
    return (
      <Link
        className="product-card"
        href={'/prod/' + product.id}
        key={product.id}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={320}
        />
        <h2>{product.name}</h2>
        <p className="price">{product.price} ₽</p>
      </Link>
    );
  });

  return (
    <>
      <h1>Каталог товаров</h1>
      <div className="products">{cards}</div>
    </>
  );
}
