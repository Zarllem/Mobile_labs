import { useEffect, useState } from "react";
import MyProduct from "../components/product-card/ProductCard";
import Header from "../components/Header/header";
import { useUser } from "../context/UserContext";
import "./Main.css";

const MainPage = () => {
  const [products, setProducts] = useState([]);
  const { isLoading } = useUser();

  useEffect(() => {
    setProducts([
      { id: 1, name: "Nike", price: 500, image: "images/кроссы.jpg" },
      { id: 2, name: "Nike 2", price: 1500, image: "images/кроссы.jpg" },
      { id: 3, name: "Nike 3", price: 2500, image: "images/кроссы.jpg" },
      { id: 4, name: "Nike 4", price: 3000, image: "images/кроссы.jpg" },
    ]);
  }, []);

  return !isLoading ? (
    <div className="main">
      <Header />
      <div className="main__container">
        <div className="row">
          {products.map((_product) => (
            <div className="col col-6 mb-3" key={_product.id}>
              <div className="card-m">
                <MyProduct
                  id={_product.id}
                  image={_product.image}
                  price={_product.price}
                  name={_product.name}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : (
    <div className="loading">Загрузка...</div>
  );
};

export default MainPage;
