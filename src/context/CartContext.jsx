import { createContext, useState } from "react";

export const CartContext = createContext();
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    /* Add To Cart */
    const addToCart = (product) => {
        const existingProduct = cart.find(item => item.id === product.id);
        if (existingProduct) {
            setCart(
                cart.map(item =>
                    item.id === product.id
                    ?{...item, quantity: item.quantity+1}
                    :item
                )
            );
        }else{
            setCart([...cart,{...product, quantity:1}]);
        }
    };

    /* Remove Item */

        const removeFromCart = (id) =>{
            setCart(cart.filter(item => item.id !==id));
        };

    /* Increase the cart product */
        
        const increaseQty = (id) => {
            setCart(
                cart.map(item =>
                    item.id === id
                    ?{...item, quantity: item.quantity + 1}
                    :item
                )
            );
        };

    /* Decrease the cart product */

        const decreaseQty = (id) =>{
            setCart(
                cart.map(item => 
                    item.id === id && item.quantity > 1
                    ? {...item, quantity: item.quantity - 1}
                    : item
                )
            );
        };
        
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQty, decreaseQty }}>
            {children}
        </CartContext.Provider>
    );
};