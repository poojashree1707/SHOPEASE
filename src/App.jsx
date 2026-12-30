
import Layout from "./Components/Layout";
import ProductCard from "./Components/ProductCard";

function App() {

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 1999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      price: 1299,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
      id: 5,
      name: "Sunglasses",
      price: 999,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
      id: 6,
      name: "Digital Camera",
      price: 8999,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
  ];

  return (
    <Layout>
      <h1>Welcome to ShopEase</h1>

      <h2>Our Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
        />
      ))}
    </Layout>
  );
}

export default App;
