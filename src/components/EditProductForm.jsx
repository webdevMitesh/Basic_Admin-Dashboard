import { useState } from "react";

function EditProductForm({ product, products, setProducts, close }) {
    const [formData, setFormData] = useState(product);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedProducts = products.map((p) =>
            p.id === product.id ? formData : p
        );
        setProducts(updatedProducts);

        close();

    };

    return (
        <div className="edit-modal">
            <form onSubmit={handleSubmit} className="edit-form">
                <h3>Edit Product</h3>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <input
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                />
                <input
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                />
                <button type="submit">
                    Update
                </button>
                <button type="button" onClick={close}>
                    Cancel
                </button>
            </form>
        </div>
    );

}

export default EditProductForm;