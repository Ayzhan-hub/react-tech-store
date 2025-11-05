import { useState } from "react";
import { HiOutlineShoppingCart } from "react-icons/hi";
import Cart from "./Cart";
import logo from "../assets/img/react.svg";

export default function Header({ products }) {
  const [isOpen, setIsOpen] = useState(false);
  const filteredProducts = products.filter(item => item.quantity > 0);

  function toggleCartList() {
    setIsOpen(!isOpen);
  }

  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Logo" className="logo-img" />
        <div className="logo-body">
          <h1 className="logo-text">ReactTechStore</h1>
          <span className="logo-span">Учебный пример онлайн-магазина</span>
        </div>
      </div>
      <div className="cart">
        <button className="cart-btn" onClick={toggleCartList}>
          <div className="cart-btn-item">
            <HiOutlineShoppingCart />
          </div>
          <div className="cart-btn-item">|</div>
          <div className="cart-btn-item">{filteredProducts.length}</div>
        </button>
        {isOpen ? <Cart products={filteredProducts} /> : null}
      </div>
    </header>
  );
}
