import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItem, removeItem } from "../redux/slice";
import { useNavigate } from "react-router-dom";

const CarList = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  console.log(cartSelector);

  const [cartItems, setCartItems] = useState(cartSelector);

  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const managrQuantity = (id, q) => {
    // console.log(id, q);
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;

    const cartTempItems = cartItems.map((item) => {
      return item.id === id ? { ...item, quantity } : item;
    });

    // console.log(cartTempItems[0]);
    setCartItems(cartTempItems);
  };

  const handlePlaceOrder = () => {
    localStorage.clear();
    dispatch(clearAllItem());
    alert("order placed");
    navigate("/");
  };

  return (
    <div className="cart-container">
      <div className="card-header">
        <h1>Your Cart Items</h1>
        <span>{cartItems.length} items</span>
      </div>
      {cartItems.length > 0
        ? cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <img src={item.thumbnail} alt="" />

                <div className="item-details">
                  <h4>{item.title}</h4>

                  <p>{item.brand}</p>
                </div>
              </div>

              <div className="item-actions">
                <div style={{ display: "flex" }}>
                  <input
                    value={item.quantity ? item.quantity : 1}
                    onChange={(e) => managrQuantity(item.id, e.target.value)}
                    style={{ margin: "15px" }}
                    type="number"
                    placeholder="Enter Quantity"
                  />
                  <div>
                    <span className="price">
                      $
                      {(item.quantity
                        ? item.price * item.quantity
                        : item.price
                      ).toFixed(2)}
                    </span>

                    <button
                      onClick={() => dispatch(removeItem(item))}
                      className="btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        : null}

      <div className="cart-footer">
        Total : $
        {cartItems
          .reduce(
            (sum, item) =>
              item.quantity
                ? sum + item.price * item.quantity
                : sum + item.price,
            0,
          )
          .toFixed(2)}
      </div>

      <button onClick={() => handlePlaceOrder()} className="btn">
        Place Order
      </button>
    </div>
  );
};

export default CarList;
