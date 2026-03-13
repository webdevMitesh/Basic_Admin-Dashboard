import { useState } from "react";
import EditProductForm from "../components/EditProductForm";

function AdminProducts() {

    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Apple Watch",
            rating: 4.5,
            quantity: 25,
            image: "https://via.placeholder.com/40"
        },
        {
            id: 2,
            name: "Samsung Buds",
            rating: 4.2,
            quantity: 12,
            image: "https://via.placeholder.com/40"
        }
    ]);

    const [search, setSearch] = useState("");
    const [editingProduct, setEditingProduct] = useState(null);

    const handleDelete = (id) => {
        setProducts(products.filter((p) => p.id !== id));
    };

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="table-box">

            <h2>Products</h2>

            <input
                className="search-input"
                placeholder="Search product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="products-table">

                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Rating</th>
                        <th>Quantity</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredProducts.map((product) => (

                        <tr key={product.id}>

                            <td className="product-cell">
                                <img src={product.image} alt={product.name} />
                                {product.name}
                            </td>

                            <td>⭐ {product.rating}</td>

                            <td>{product.quantity}</td>

                            <td>

                                <button
                                    className="edit-btn"
                                    onClick={() => setEditingProduct(product)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(product.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {editingProduct && (

                <EditProductForm
                    product={editingProduct}
                    products={products}
                    setProducts={setProducts}
                    close={() => setEditingProduct(null)}
                />

            )}

        </div>

    );

}

export default AdminProducts;