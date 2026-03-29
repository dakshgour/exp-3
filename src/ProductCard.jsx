function ProductCard({ name, price, inStock }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      width: "200px",
      textAlign: "center"
    }}>
      <h3>{name}</h3>
      <p>${price}</p>

      <span style={{
        color: inStock ? "green" : "red"
      }}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;