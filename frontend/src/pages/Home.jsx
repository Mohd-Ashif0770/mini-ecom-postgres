import { useEffect } from "react";
import { useState } from "react";
import { getAllProducts } from "../api/product.api";
import ProductCard from "../components/ProductCard";
import AddProductModel from "../components/AddProductModel";
import { useCallback } from "react";
import { getCategoriesApi } from "../api/category.api";
import { Search } from "lucide-react";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchCategories = useCallback(async () => {
    try {
      const res = await getCategoriesApi();

      if (res.status === 200) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const res = await getAllProducts();

      if (res.status === 200) {
        setProducts(res.data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const filterdProducts = products.filter((product) => {

    if (categoryFilter && product.category_name !== categoryFilter) {
      return false;
    }

    if(searchTerm && !product.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())){
        return false
    }

    return true;
  });

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  if (loading)
    return <h2 className="text-center mt-30 text-gray-700">Loading...</h2>;

  return (
    <div className="px-8 mt-10">
      <div className="flex justify-between">
        <h2 className="text-2xl text-gray-800 font-medium">All Products</h2>
        <div className="flex justify-between gap-6">
          <div className="relative">
            <Search
              size={20}
              className="absolute top-2.5 left-3 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-400 rounded-full py-1.5 px-3 pl-10 outline-none"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="  outline-none border border-gray-400 text-gray-600 rounded-full py-1 px-3 shadow cursor-pointer"
          >
            <option value="">Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-green-100 text-green-600 border border-green-300 hover:bg-green-500 hover:text-white rounded-full py-1.5 px-3 shadow cursor-pointer"
          >
            + Add Product
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {filterdProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            setProducts={setProducts}
            categories={categories}
          />
        ))}
      </div>
      {isOpen && (
        <AddProductModel
          setProducts={setProducts}
          categories={categories}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default Home;
