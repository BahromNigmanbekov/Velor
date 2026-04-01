export default function ProductCard({ product, onAddToCart, onEdit, onDelete }) {
  return (
    <div style={{border:"1px solid #ccc", padding:"10px", borderRadius:"8px", width:"200px"}}>
      {product.image_url && <img src={product.image_url} alt={product.name} style={{width:"100%"}} />}
      <h3>{product.name}</h3>
      <p>{product.price}$</p>
      {onAddToCart && <button onClick={()=>onAddToCart(product)}>Add to Cart</button>}
      {onEdit && <button onClick={()=>onEdit(product)}>Edit</button>}
      {onDelete && <button onClick={()=>onDelete(product)}>Delete</button>}
    </div>
  );
}