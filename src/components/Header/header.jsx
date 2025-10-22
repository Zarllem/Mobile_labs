import { useUser } from "../../context/UserContext";
import "./header.css";

const Header = () => {
  const { user, balance, cartCount, resetCart, resetBalance } = useUser();
  return (
    <header className="header">
      <div className="user-info">
        <span className="user-name">{user.name}</span>
        <span className="user-balance" onClick={resetBalance}>
          Баланс: {balance}р
        </span>
      </div>
      <div className="cart-info" onClick={resetCart}>
        <span>🛒</span>
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </header>
  );
};

export default Header;
