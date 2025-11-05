import ProductCard from "./ProductCard";

export default function Products({ products, setProducts }) {
  function decreaseQuantity(id) {
    const updatedProducts = products.map(item => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity - 1 };
      }

      return item;
    });
    setProducts(updatedProducts);
  }

  function increaseQuantity(id) {
    const updatedProducts = products.map(item => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }

      return item;
    });
    setProducts(updatedProducts);
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          decreaseQuantity={decreaseQuantity}
          increaseQuantity={increaseQuantity}
        />
      ))}
    </div>
  );
}
