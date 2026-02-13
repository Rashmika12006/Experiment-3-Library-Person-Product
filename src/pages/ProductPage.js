function ProductPage() {
  const products = [
    { name: "Wireless Headphones", price: "$129.99", stock: true },
    { name: "Mechanical Keyboard", price: "$89.99", stock: false },
    { name: "Smart Watch", price: "$199.99", stock: true }
  ];

  return (
    <div className="page">
      <h1>Product Cards</h1>

      <div className="product-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="img-box"></div>
            <h3>{p.name}</h3>
            <p className="price">{p.price}</p>
            <span className={`stock ${p.stock ? "in" : "out"}`}>
              {p.stock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductPage;
