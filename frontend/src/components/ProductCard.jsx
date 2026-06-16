import { useState } from "react";
import EditProductModel from "./EditProductModel";
import { toast } from "sonner";
import { deleteProductApi } from "../api/product.api";

const ProductCard = ({ product, setProducts, categories }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id) => {
    try {
      const confirm = window.confirm("Do you want to delete this product?");
      console.log(confirm);
      if (!confirm) return;

      setLoading(true);
      const res = await deleteProductApi(id);

      if (res.status === 200) {
        setProducts((prev) => prev.filter((product) => product.id !== id));
        toast.success("Product deleted successfully");
      }
    } catch (error) {
      console.log(error);
      const message = error.res.data.message || "Failed to delete product";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="rounded-lg shadow-lg">
      <img src={product.image} alt="card image" className="rounded-t-lg" />
      <div className="py-3 px-3">
        <h2 className="text-xl text-gray-800 font-medium">{product.name}</h2>
        <p className="text-sm text-gray-700 my-1">{product.description}</p>
        <p className="text-green-700 text-lg mb-3">Rs. {product.price}</p>
        <div className="flex justify-around gap-4 my-1">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-200 text-blue-500 border border-blue-400 cursor-pointer rounded py-1.5 px-3 flex-1 hover:bg-blue-400 hover:text-white"
          >
            Edit
          </button>
          <button
            onClick={()=> handleDelete(product.id)}
            disabled={loading}
            className="bg-red-100 text-red-500 border border-red-300 cursor-pointer rounded py-1.5 px-3 flex-1 hover:bg-red-400 hover:text-white"
          >
            Delete
          </button>
        </div>
      </div>

      {isOpen && (
        <EditProductModel
          product={product}
          setProducts={setProducts}
          categories={categories}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ProductCard;
