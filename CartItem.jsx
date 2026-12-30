
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      <nav className="navbar">
        <h2>🌿 Paradise Nursery</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">🛒 Cart ({totalItems})</Link>
        </div>
      </nav>

      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div>
            <h2>Your cart is empty!</h2>
            <Link to="/plants">
              <button>Continue Shopping</button>
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Unit Price: ₹{item.price}</p>
                  <p>
                    Total: ₹{item.price * item.quantity}
                  </p>
                </div>

                <div>
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1
                        })
                      )
                    }
                  >
                    -
                  </button>

                  <span style={{ margin: "10px" }}>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1
                        })
                      )
                    }
                  >
                    +
                  </button>

                  <button
                    onClick={() => dispatch(removeItem(item.id))}
                    style={{ marginLeft: "10px", background: "red" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            <h2>Total Amount: ₹{totalAmount}</h2>

            <button
              onClick={() => alert("Coming Soon!")}
            >
              Checkout
            </button>

            <Link to="/plants">
              <button style={{ marginLeft: "10px" }}>
                Continue Shopping
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
