import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AddToCart from "./AddToCart";
// import { addItem, removeItem } from "../redux/slice";
import { fetchProducts } from "../redux/ProductSlice";
import { addItem, removeItem } from "../redux/slice";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.products.items);

  const cartSelector = useSelector((state) => state.cart.items);

  console.log(productSelector);

  return (
    <div className="grid">
      {productSelector.length &&
        productSelector.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.thumbnail} alt="" />
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">{item.price}</div>
              <div className="rating">{item.rating}</div>
            </div>

            {cartSelector.find((cartItem) => cartItem.id === item.id) ? (
              <button onClick={() => dispatch(removeItem(item))}  className="btn remove-button">
                Remove from Cart
              </button>
            ) : (
              <button onClick={() => dispatch(addItem(item))} className="btn">
                Add To Cart
              </button>
            )}
          </div>
        ))}
    </div>
  );
};

export default Product;
