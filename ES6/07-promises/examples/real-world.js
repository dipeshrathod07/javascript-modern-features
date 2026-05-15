// Real-world Promise examples

const fetchProduct = productId => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id: productId, name: "Laptop", price: 55000 });
    }, 100);
  });
};

const fetchStock = productId => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ productId, quantity: 12 });
    }, 120);
  });
};

Promise.all([fetchProduct(101), fetchStock(101)])
  .then(([product, stock]) => {
    console.log(`${product.name} costs ${product.price} and has stock ${stock.quantity}`);
  })
  .catch(error => console.log("Failed to load product details", error));
