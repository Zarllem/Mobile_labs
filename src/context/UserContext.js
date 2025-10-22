import {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  const changeBalance = (newBalance) => {
    setBalance(newBalance);
  };

  const addCart = (count) => {
    setCartCount(cartCount + count);
  };

  const resetCart = () => {
    setCartCount(0);
  };

  const resetBalance = () => {
    setBalance(3000);
  };

  useEffect(() => {
    setTimeout(() => {
      setUser({
        id: 1,
        name: "Илья",
        age: "20",
      });
      setBalance(3000);
      setIsLoading(false);
    }, 100);
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        changeBalance,
        balance,
        cartCount,
        addCart,
        setCartCount,
        resetCart,
        resetBalance,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
