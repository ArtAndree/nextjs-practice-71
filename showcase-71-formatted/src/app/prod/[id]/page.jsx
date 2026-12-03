import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import products from '../../data';

export default async function Page({ params }) {
  let { id } = await params;
  let product = products.find(product => String(product.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Link className="back" href="/">← Назад в каталог</Link>
      <div className="product-detail">
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={320}
        />
        <div>
          <h1>{product.name}</h1>
          <p className="price">{product.price} ₽</p>
          <h2>Описание товара</h2>
          <p>{product.description}</p>
        </div>
      </div>
    </>
  );
}
