export default function Cart({ products }) {
  return (
    <div className="cart-list">
      <div className="cart-item cart-header">
        <div></div>
        <div>Название товара</div>
        <div>Кол-во</div>
        <div>Общая сумма</div>
      </div>
      {products.map(item => (
        <div className="cart-item">
          <div>
            <img src={item.imageUrl} className="cart-item-img" />
          </div>
          <div>{item.title}</div>
          <div className="cart-item-count">{item.quantity}</div>
          <div className="cart-item-price">{(item.price * item.quantity).toFixed(2)}$</div>
        </div>
      ))}
    </div>
  );
}
