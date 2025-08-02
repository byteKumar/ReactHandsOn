import { Product } from "./Product";
import { useState } from "react";

const ProductList = () => {
  const [visible, setVisible] = useState(true);
  const [products, setProducts] = useState([
    { name: "Product 1", id: 1, available: true, quantity: 10 },
    // { name: "Product 2", id: 2, available: true, quantity: 5 },
    // { name: "Product 3", id: 3, available: false, quantity: 0 },
    // { name: "Product 4", id: 4, available: true, quantity: 8 },
    // { name: "Product 5", id: 5, available: true, quantity: 12 },
    // { name: "Product 6", id: 6, available: false, quantity: 0 },
    // { name: "Product 7", id: 7, available: true, quantity: 0 },
    // { name: "Product 8", id: 8, available: true, quantity: 0 }
  ]);

  const handleProductAdd = (event) => {
    console.log(event.key);
    if (event.key === "Enter") {
      const newProduct = {
        name: event.target.value,
        id: Math.random(),
        available: true,
        quantity: 1,
      };
      setProducts([...products, newProduct]);
    }
  };
  return (
    <div className="product-wrapper">
      <div><button onClick={() => setVisible(!visible)}>Toggle Products</button></div>
      {visible ? (
        <div>
          <input placeholder="Add Product" onKeyDown={handleProductAdd} />
          {products.map((product) => {
            return product.available ? (
              <Product name={product.name} quantity={product.quantity} />
            ) : null;
          })}
        </div>
      ) : null}
    </div>
  );
};

export default ProductList;
