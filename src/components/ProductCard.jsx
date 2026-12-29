
import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  Trash2,
  Package,
  Hash,
} from "lucide-react";

function ProductCard({ product, onDelete }) {
  const getStockStatus = () => {
    if (Number(product.stock) === 0) {
      return {
        label: "Out of Stock",
        style: "bg-red-100 text-red-600",
      };
    }

    if (Number(product.stock) <= 5) {
      return {
        label: "Low Stock",
        style: "bg-orange-100 text-orange-600",
      };
    }

    return {
      label: "In Stock",
      style: "bg-green-100 text-green-600",
    };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Product Image */}
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm text-blue-700 dark:text-blue-400 text-xs font-bold px-3 py-2 rounded-full shadow-sm">
          {product.category}
        </span>

        {/* Stock Badge */}
        <span
          className={`absolute top-4 right-4 text-xs font-bold px-3 py-2 rounded-full ${stockStatus.style}`}
        >
          {stockStatus.label}
        </span>

      </div>

      {/* Product Details */}
      <div className="p-5">

        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <Hash size={14} />
          Product ID: {product.id}
        </div>

        <h2 className="text-xl font-bold text-slate-800 dark:text-white line-clamp-1">
          {product.name}
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 min-h-10">
          {product.description}
        </p>

        {/* Price and Stock */}
        <div className="flex items-end justify-between mt-5">

          <div>
            <p className="text-xs text-slate-400">
              Product Price
            </p>

            <h3 className="text-2xl font-extrabold text-blue-700 dark:text-blue-400">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="text-right">
            <Package
              size={18}
              className="ml-auto text-slate-400"
            />

            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">
              {product.stock} Units
            </p>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">

          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center gap-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            <Eye size={16} />
            View
          </Link>

          <Link
            to={`/edit/${product.id}`}
            className="flex items-center justify-center gap-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 py-2.5 rounded-lg text-sm font-semibold hover:bg-amber-500 hover:text-white transition"
          >
            <Pencil size={16} />
            Edit
          </Link>

          <button
            onClick={() => onDelete(product.id)}
            className="flex items-center justify-center gap-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 py-2.5 rounded-lg text-sm font-semibold hover:bg-red-600 hover:text-white transition"
          >
            <Trash2 size={16} />
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;
