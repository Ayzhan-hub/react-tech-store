import { HiOutlineShoppingCart } from "react-icons/hi";
import { LuPlus } from "react-icons/lu";
import { LuMinus } from "react-icons/lu";

export default function ProductCard({ product, decreaseQuantity, increaseQuantity }) {
  function decrease() {
    decreaseQuantity(product.id);
  }

  function increase() {
    increaseQuantity(product.id);
  }

  return (
    <div className="card">
      <div className="card-img">
        <img src={product.imageUrl} alt={product.title} />
      </div>
      <h4 className="card-title">{product.title}</h4>
      <div className="card-price">
        <span>{product.price}$</span>
      </div>
      {product.quantity === 0 ? (
        <button className="card-add-btn" onClick={increase}>
          <HiOutlineShoppingCart />
          Добавить в корзину
        </button>
      ) : (
        <div className="card-btn">
          <div className="card-btn-manage">
            <LuMinus onClick={decrease} />
          </div>
          <div className="card-btn-count">{product.quantity}</div>
          <div className="card-btn-manage">
            <LuPlus onClick={increase} />
          </div>
        </div>
      )}
    </div>
  );
}
