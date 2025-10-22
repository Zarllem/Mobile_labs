import { useState } from "react";
import { useUser } from "../../context/UserContext";
import "./ProductCard.css";

const MyProduct = ({ id, name, image, price }) => {
  const { changeBalance, balance, addCart } = useUser();
  const [isBuy, setISBuy] = useState(false);

  const buy = (price) => {
    const myBalance = balance;
    if (isBuy === false) {
      const result = myBalance - price;
      if (result >= 0) {
        changeBalance(result);
        setISBuy(true);
        addCart(1);
      }
    } else {
      const result = myBalance + price;
      setISBuy(false);
      changeBalance(result);
      addCart(-1);
    }
  };

  return (
    <div className={`card ${isBuy ? "purchased" : ""}`}>
      <div className="card-image">
        <img src={image} className="card-img-top" alt={name} />
      </div>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-price">Цена: {price}р</p>
        <button
          onClick={() => {
            buy(price);
          }}
          className={`btn ${isBuy ? "" : "ntm-primary"}`}
        >
          {isBuy ? "Куплено" : "Купить"}
        </button>
      </div>
    </div>
  );
};
export default MyProduct;
