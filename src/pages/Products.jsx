import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {

    const { addToCart } = useContext(CartContext);

    const products = [
        {
            id: 1,
            name: "Apple Watch",
            price: 5000,
            rating: 4.5,
            image: "https://via.placeholder.com/150"
        },
        {
            id: 2,
            name: "Samsung Buds",
            price: 3000,
            rating: 4.2,
            image: "https://via.placeholder.com/150"
        },
        {
            id: 3,
            name: "iPhone 14",
            price: 70000,
            rating: 4.8,
            image: "https://via.placeholder.com/150"
        }
    ];

    return (
        <div>
            <h1>Products</h1>
            <div style={{
                display: "flex",
                gap: "20px",
                flexWrap: "Wrap",
                marginTop: "20px"
            }}>
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    );
}

export default Products;