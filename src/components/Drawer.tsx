import "../style/drawer-style.css";

function Draver({ isOpen, onClose, items = [], onRemove }: any) {
  const totalPrice = items.reduce(
    (sum: number, item: any) => sum + item.price,
    0,
  );
  const taxPrice = totalPrice * 0.05;
  const totalWithTax = totalPrice + taxPrice;

  return (
    <>
      <div
        className="overlay"
        style={{ display: isOpen ? "block" : "none" }}
        onClick={onClose}
      >
        <div onClick={(e) => e.stopPropagation()} className="drawer">
          <h2>
            Корзина
            <img
              onClick={onClose}
              className="remove-btn"
              src="/img/btn-remove.svg"
              alt="Remove"
            />
          </h2>
          <div className="items">
            {items.map((obj: any) => (
              <div className="cart-item">
                <img
                  className="img-item"
                  src={obj.image}
                  alt="alt"
                  width={70}
                  height={70}
                />
                <div className="cart-content">
                  <p>{obj.title}</p>
                  <b>{obj.price} руб.</b>
                </div>
                <img
                  className="remove-btn"
                  src="/img/btn-remove.svg"
                  alt="Remove"
                  onClick={() => onRemove(obj.id)}
                />
              </div>
            ))}
          </div>
          {items.length > 0 && (
            <div className="cartTotalBlock">
              <ul>
                <li>
                  <span>Итого:</span>
                  <div></div>
                  <b>{totalPrice.toLocaleString()} руб.</b>
                </li>
                <li>
                  <span>Налог 5%:</span>
                  <div></div>
                  <b>{taxPrice.toLocaleString()} руб.</b>
                </li>
                {totalWithTax > 0 && (
                  <li className="total-with-tax">
                    <span>Всего с налогом:</span>
                    <div></div>
                    <b>{totalWithTax.toLocaleString()} руб.</b>
                  </li>
                )}
              </ul>
              <button className="green-btn">
                Оформить заказ
                <img src="/img/arrow.svg" alt="arrow" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Draver;
