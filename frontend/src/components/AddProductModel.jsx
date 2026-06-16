import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createProductSchema } from "../validations/product.validation";
import { createProductApi } from "../api/product.api";
import { useState } from "react";

const AddProductModel = ({ setProducts, categories, onClose }) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createProductSchema),
    mode: "onChange",
  });

  const submitHandler = async (data) => {
    try {
      setLoading(true);
      const res = await createProductApi(data);
      const newProduct = res.data.data;

      if (res.status === 201) {
        setProducts(prev => [newProduct, ...prev])
        toast.success("Product created");
        onClose();
        reset();
      }
    } catch (error) {
      const message = error.res?.data?.message || "Failed to create product";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-1 flex justify-center items-center z-50 backdrop-blur-sm bg-black/40">
      <div className="w-full max-w-lg p-6 rounded-lg bg-white">
        {/* header */}
        <div className="flex justify-between">
          <h2 className="text-blue-600 text-xl font-medium">Add product</h2>
          <button
            onClick={onClose}
            className="bg-gray-100 p-1.5 rounded-full text-gray-600 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4 mt-4">
          <div>
            <label className="block mb-1 text-sm text-gray-800">Name : </label>
            <input
              type="text"
              {...register("name")}
              placeholder="enter product name"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-800">Price : </label>
            <input
              type="number"
              {...register("price")}
              placeholder="enter product price"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.price && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-800">Image : </label>
            <input
              type="text"
              {...register("image")}
              placeholder="paste image url"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.image && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.image.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-800">
              Category :{" "}
            </label>
            <select
              {...register("category_id")}
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select a Category</option>
               {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
            ))}
            </select>
             {errors.category_id && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.category_id.message}
              </p>
            )}

          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-800">
              Description :{" "}
            </label>
            <textarea
              rows={3}
              {...register("description")}
              placeholder="type product description"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.description.message}
              </p>
            )}
          </div>
          <div className="flex justify-end">
            <button
              className="cursor-pointer bg-blue-500 text-white py-1.5 px-3 font-medium rounded"
              type="submit"
              disabled={loading}
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModel;
