import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

    const {
        cart,
        removeFromCart,
        increaseQty,
        decreaseQty
    } = useContext(CartContext);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div>
            <h1>Your Cart</h1>
            {cart.length === 0 && <p>Cart is empty</p>}
            {cart.map(item => (
                <div
                    key={item.id}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        border: "1px solid #ddd",
                        padding: "15px",
                        marginBottom: "10px"
                    }}
                >
                    <h3>{item.name}</h3>
                    <p>Price: ₹{item.price}</p>
                    <p>Qty: {item.quantity}</p>
                    <button onClick={() => increaseQty(item.id)}>
                        +
                    </button>
                    <button onClick={() => decreaseQty(item.id)}>
                        -
                    </button>
                    <button onClick={() => removeFromCart(item.id)}>
                        Remove
                    </button>
                </div>
            ))}
            <h2>Total: ₹{total}</h2>
        </div>
    );
}

export default Cart;