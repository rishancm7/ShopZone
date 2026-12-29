
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowLeft,
  Pencil,
  Package,
  Hash,
  ShoppingBag,
} from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const products = useSelector((state) => state.products);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center bg-white dark:bg-slate-900 p-10 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
          <ShoppingBag size={50} className="mx-auto text-slate-300 mb-4" />
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Product Not Found
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            The product you are looking for does not exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = Number(product.stock) === 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 font-medium mb-8"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid md:grid-cols-2 gap-10 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">

          <div className="bg-slate-100 dark:bg-slate-800 min-h-80">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full min-h-80 object-cover"
            />
          </div>

          <div className="p-6 md:p-10">

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-semibold">
                {product.category}
              </span>

              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  isOutOfStock
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : "In Stock"}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
              {product.name}
            </h1>

            <p className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 mt-5">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            <div className="border-t border-slate-200 dark:border-slate-700 my-7" />

            <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-3">
              Product Description
            </h2>

            <p className="text-slate-600 dark:text-slate-300 leading-7">
              {product.description || "No description available."}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                <Package className="text-blue-600 mb-2" size={22} />
                <p className="text-sm text-slate-400">Available Stock</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">
                  {product.stock} Units
                </p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                <Hash className="text-blue-600 mb-2" size={22} />
                <p className="text-sm text-slate-400">Product ID</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">
                  {product.id}
                </p>
              </div>

            </div>

            <Link
              to={`/edit/${product.id}`}
              className="flex items-center justify-center gap-2 w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition"
            >
              <Pencil size={19} />
              Edit Product
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
