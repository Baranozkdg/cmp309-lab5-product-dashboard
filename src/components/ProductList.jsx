import Product from './Product.jsx';

const PRODUCTS = [
  { id: 1, title: 'Laptop', price: 1200 },
  { id: 2, title: 'Phone', price: 800 },
  { id: 3, title: 'Tablet', price: 600 },
];

export default function ProductList() {
  return (
    <section className="product-list" aria-label="Product list">
      <h2>Products</h2>
      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <Product key={product.id} title={product.title} price={product.price} />
        ))}
      </div>
    </section>
  );
}
