function ProductCard({ product, addToCart }) {

    return (
        <div style={{
            border: "1px solid #ddd",
            padding: "15px",
            width: "220px",
            borderRadius: "8px",
            textAlign: "center",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
        }}>
            <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h3>{product.name}</h3>
            <p>⭐ {product.rating}</p>
            <h4>₹{product.price}</h4>
            <button
                onClick={() => addToCart(product)}
                style={{
                    padding: "8px 12px",
                    background: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                }}
            >
                Add To Cart
            </button>
        </div>
    );
}

export default ProductCard;