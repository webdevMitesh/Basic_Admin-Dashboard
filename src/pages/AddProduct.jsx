import { useState } from "react";

function AddProduct() {

    const [product, setProduct] = useState({
        name: "",
        rating: "",
        quantity: "",
        image: ""
    });

    const [preview, setPreview] = useState("");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProduct({
            ...product,
            [name]: value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        console.log("New Product:", product);

        alert("Product Added (Demo)");

    };

    return (

        <div className="form-box">

            <h2>Add Product</h2>

            <form onSubmit={handleSubmit} className="product-form">

                <input
                    name="name"
                    placeholder="Product Name"
                    value={product.name}
                    onChange={handleChange}
                />

                <input
                    name="rating"
                    placeholder="Rating"
                    value={product.rating}
                    onChange={handleChange}
                />

                <input
                    name="quantity"
                    placeholder="Quantity"
                    value={product.quantity}
                    onChange={handleChange}
                />

                <input
                    name="image"
                    placeholder="Image URL"
                    value={product.image}
                    onChange={(e) => {
                        handleChange(e);
                        setPreview(e.target.value);
                    }}
                />

                {preview && (

                    <img
                        src={preview}
                        alt="preview"
                        className="preview-img"
                    />

                )}

                <button type="submit">
                    Add Product
                </button>

            </form>

        </div>

    );

}

export default AddProduct;