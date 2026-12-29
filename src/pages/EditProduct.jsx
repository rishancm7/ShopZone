
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Package,
  Image,
  IndianRupee,
  FileText,
  ArrowLeft,
  Save,
} from "lucide-react";

import { updateProduct } from "../redux/productSlice";
import { useNotification } from "../context/NotificationContext";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products);
  const { showNotification } = useNotification();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState(() => ({
    name: product?.name || "",
    category: product?.category || "",
    price: product ? String(product.price) : "",
    stock: product ? String(product.stock) : "",
    image: product?.image || "",
    description: product?.description || "",
  }));

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (formData.price === "" || Number(formData.price) <= 0) {
      newErrors.price = "Enter a valid price";
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      newErrors.stock = "Enter a valid stock quantity";
    }

    if (!formData.image.trim()) {
      newErrors.image = "Image URL is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (validateForm()) {
      dispatch(
        updateProduct({
          id: Number(id),
          updatedData: {
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
          },
        })
      );

      showNotification("Product updated successfully!");
      navigate("/");
    }
  }

  const inputClass =
    "w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelClass =
    "block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2";

  const headingClass =
    "text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2";

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center transition-colors">
        <Package size={50} className="text-slate-300 mb-4" />

        <h2 className="text-2xl font-bold text-slate-700 dark:text-white">
          Product Not Found!
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-5 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-300 hover:text-blue-600 mb-6 transition"
        >
          <ArrowLeft size={18} />
          Back to Products
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <Package size={28} />
            </div>

            <span className="text-purple-100 font-medium">
              Product Management
            </span>
          </div>

          <h1 className="text-3xl font-bold">
            Edit Product
          </h1>

          <p className="text-purple-100 mt-2">
            Update your product information below.
          </p>

          <p className="text-purple-200 text-sm mt-3">
            Product ID: {product.id}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8 space-y-7 transition-colors"
        >

          {/* Basic Information */}
          <div>
            <h2 className={headingClass}>
              <Package size={21} className="text-blue-600" />
              Basic Information
            </h2>

            <div className="mt-5 space-y-5">

              <div>
                <label className={labelClass}>
                  Product Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Accessories">Accessories</option>
                </select>

                {errors.category && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.category}
                  </p>
                )}
              </div>

            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-700" />

          {/* Pricing and Inventory */}
          <div>
            <h2 className={headingClass}>
              <IndianRupee size={21} className="text-green-600" />
              Pricing and Inventory
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">

              <div>
                <label className={labelClass}>
                  Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.price && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.price}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  Stock Quantity *
                </label>

                <input
                  type="number"
                  name="stock"
                  min="0"
                  step="1"
                  value={formData.stock}
                  onChange={handleChange}
                  className={inputClass}
                />

                {errors.stock && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.stock}
                  </p>
                )}
              </div>

            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-700" />

          {/* Product Image */}
          <div>
            <h2 className={headingClass}>
              <Image size={21} className="text-purple-600" />
              Product Image
            </h2>

            <div className="mt-5">
              <label className={labelClass}>
                Image URL *
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.image && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.image}
                </p>
              )}

              {formData.image.trim() && (
                <img
                  src={formData.image}
                  alt="Product preview"
                  className="mt-4 w-full max-h-64 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                />
              )}
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-700" />

          {/* Description */}
          <div>
            <h2 className={headingClass}>
              <FileText size={21} className="text-orange-600" />
              Product Description
            </h2>

            <div className="mt-5">
              <label className={labelClass}>
                Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className={inputClass}
              />

              {errors.description && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.description}
                </p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">

            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 py-3 rounded-xl font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 flex justify-center items-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 shadow-md transition"
            >
              <Save size={20} />
              Save Changes
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default EditProduct;
