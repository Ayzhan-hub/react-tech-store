import { useState } from "react";
import Header from "./components/Header";
import Categories from "./components/Categories";
import Products from "./components/Products";
import { products as initialProducts } from "./data/products";
import { categories } from "./data/categories";
import "./assets/css/style.css";

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [activeCatogory, setActiveCategory] = useState(categories[0].en);

  return (
    <div className="app">
      <Header products={products} />
      <Categories
        activeCatogory={activeCatogory}
        setActiveCategory={setActiveCategory}
        categories={categories}
      />
      <Products
        products={products.filter(item => item.category === activeCatogory)}
        setProducts={setProducts}
      />
    </div>
  );
}
