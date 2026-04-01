import { useEffect, useState } from "react";
import { supabase } from "../api/supabaseClient";

export default function Shop({ cart, setCart }) {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchProducts();
    }, []);

    // 🔥 SEARCH bilan fetch
    const fetchProducts = async (value = "") => {
        let query = supabase.from("products").select("*");

        if (value) {
            query = query.ilike("name", `%${value}%`);
        }

        const { data, error } = await query;

        if (error) return alert(error.message);
        setProducts(data);
    };

    const rateProduct = async (product) => {
        const { error } = await supabase
            .from("products")
            .update({ rating: product.rating + 1 })
            .eq("id", product.id);

        if (error) return alert(error.message);

        fetchProducts(); // yangilash
    };

    // 🔍 input change
    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchProducts(value);
    };

    const addToCart = (product) => {
        const exist = cart.find((p) => p.id === product.id);

        if (exist) {
            setCart(
                cart.map((p) =>
                    p.id === product.id ? { ...p, qty: p.qty + 1 } : p
                )
            );
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    return (
        <div className="page">
            <h2>Shop</h2>

            {/* 🔍 SEARCH INPUT */}
            <input
                className="search-input"
                placeholder="Search product..."
                value={search}
                onChange={handleSearch}
            />

            <div className="products-grid">
                {products.map((p) => (
                    <div key={p.id} className="product-card">

                        <div className="rating">
                            ⭐ {p.rating || 0}
                            <button onClick={() => rateProduct(p)}>+</button>
                        </div>
                        <img src={p.image_url} />
                        <h3>{p.name}</h3>
                        <p>${p.price}</p>

                        <button onClick={() => addToCart(p)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}