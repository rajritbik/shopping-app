import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AddToCart = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  console.log(cartSelector.length);

  return (
    <div>
      <div className="cart">
        <Link to='/cart'>
          <img
            src="https://imgs.search.brave.com/xLSFcqKNeglkCGWE24W_13IAeMU9lkTQ_iPYxpzKLM4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9lLWNvbW1l/cmNlLWN1cnJlbmN5/LXNob3BwaW5nL3No/b3BwaW5nLWNhcnQt/d2hpdGUtaWNvbi5w/bmc"
            alt="cart"
            className="cart-icon"
          />
          <span className="cart-count">
            {cartSelector.length ? cartSelector.length : 0}
          </span>
        </Link>
      </div>
    </div>
  );
};

export default AddToCart;
