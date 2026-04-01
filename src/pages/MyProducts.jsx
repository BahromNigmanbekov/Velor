import { useEffect, useState } from "react";
import { supabase } from "../api/supabaseClient";

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const DEMO_USER = "DEMO_USER_001";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("user_id", DEMO_USER);

    if (error) return alert(error.message);
    setProducts(data);
  };

  const deleteProduct = async (id) => {
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  };

  return (
    <div className="page">
      <h2>My Products</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image_url} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <p>${p.price}</p>

            <button onClick={() => deleteProduct(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}