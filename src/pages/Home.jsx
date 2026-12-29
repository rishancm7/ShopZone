
import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import {
  Package,
  Layers,
  Boxes,
  IndianRupee,
  Sparkles,
  Plus,
  ArrowUpDown,
  LayoutGrid,
  List,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

import { deleteProduct } from "../redux/productSlice";
import { useNotification } from "../context/NotificationContext";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products);
  const { showNotification } = useNotification();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [viewMode, setViewMode] = useState("grid");
  const [deleteId, setDeleteId] = useState(null);

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const inventoryValue = products.reduce(
    (total, product) =>
      total + Number(product.price) * Number(product.stock),
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") {
      return Number(a.price) - Number(b.price);
    }

    if (sortOrder === "highToLow") {
      return Number(b.price) - Number(a.price);
    }

    return 0;
  });

  function handleDelete(id) {
    setDeleteId(id);
  }

  function confirmDelete() {
    dispatch(deleteProduct(deleteId));
    showNotification("Product deleted successfully!");
    setDeleteId(null);
  }

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
    setSortOrder("default");
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm mb-5">
              <Sparkles size={16} />
              Welcome to ShopZone
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Manage Your Products
              <span className="block text-blue-200">
                Smarter and Faster.
              </span>
            </h1>

            <p className="text-blue-100 mt-5 text-lg">
              Organize your products, monitor your inventory
              and manage your store from one place.
            </p>

            <Link
              to="/create"
              className="inline-flex items-center gap-2 mt-8 bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 hover:scale-105 transition"
            >
              <Plus size={20} />
              Add New Product
            </Link>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {[
            {
              title: "Total Products",
              value: products.length,
              icon: Package,
              color: "bg-blue-100 text-blue-600",
            },
            {
              title: "Categories",
              value: categories.length,
              icon: Layers,
              color: "bg-purple-100 text-purple-600",
            },
            {
              title: "Total Stock",
              value: totalStock,
              icon: Boxes,
              color: "bg-green-100 text-green-600",
            },
            {
              title: "Inventory Value",
              value: `₹${inventoryValue.toLocaleString("en-IN")}`,
              icon: IndianRupee,
              color: "bg-orange-100 text-orange-600",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 transition-colors"
              >
                <div className={`${item.color} p-3 rounded-xl w-fit`}>
                  <Icon size={24} />
                </div>

                <p className="text-slate-500 dark:text-slate-400 mt-4 text-sm">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-1">
                  {item.value}
                </h2>
              </div>
            );
          })}

        </div>
      </section>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Store Inventory
            </p>

            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
              Our Products
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Browse and manage your product collection.
            </p>
          </div>

          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {sortedProducts.length} products found
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8">

          <div className="flex items-center gap-2 mb-4 text-slate-700 dark:text-slate-200 font-semibold">
            <ArrowUpDown size={18} />
            Search and Filter
          </div>

          <div className="flex flex-col md:flex-row gap-4">

            <div className="flex-1">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </div>

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Default Sorting</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>

          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-end mb-5">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-sm">

            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <LayoutGrid size={17} />
              Grid
            </button>

            <button
              onClick={() => setViewMode("table")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                viewMode === "table"
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <List size={17} />
              Table
            </button>

          </div>
        </div>

        {/* Products */}
        {sortedProducts.length > 0 ? (
          <>
            {/* Grid View */}
            {viewMode === "grid" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            {/* Table View */}
            {viewMode === "table" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">

                <table className="w-full text-left min-w-[750px]">

                  <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                    <tr className="text-sm text-slate-500 dark:text-slate-300">
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">

                    {sortedProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/70 transition"
                      >

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                            />

                            <div>
                              <p className="font-semibold text-slate-800 dark:text-white">
                                {product.name}
                              </p>
                              <p className="text-xs text-slate-400">
                                ID: {product.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                          {product.category}
                        </td>

                        <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400">
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              Number(product.stock) === 0
                                ? "bg-red-100 text-red-600"
                                : Number(product.stock) <= 5
                                ? "bg-orange-100 text-orange-600"
                                : "bg-green-100 text-green-600"
                            }`}
                          >
                            {product.stock} Units
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">

                            <Link
                              to={`/product/${product.id}`}
                              title="View product"
                              className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                            >
                              <Eye size={17} />
                            </Link>

                            <Link
                              to={`/edit/${product.id}`}
                              title="Edit product"
                              className="p-2 rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white transition"
                            >
                              <Pencil size={17} />
                            </Link>

                            <button
                              onClick={() => handleDelete(product.id)}
                              title="Delete product"
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center py-20">

            <Package size={50} className="mx-auto text-slate-300" />

            <h2 className="text-xl font-bold text-slate-700 dark:text-white mt-4">
              No Products Found
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Try changing your search or category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Clear Filters
            </button>

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-center py-6">
        <p>© 2026 ShopZone. Product Management System.</p>
      </footer>

      {/* Delete Confirmation Modal */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-7 shadow-2xl border border-slate-200 dark:border-slate-700">

            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 size={28} />
            </div>

            <h2 className="text-xl font-bold text-slate-800 dark:text-white text-center mt-5">
              Delete Product?
            </h2>

            <p className="text-slate-500 dark:text-slate-400 text-center mt-2">
              Are you sure you want to delete this product?
              This action cannot be undone.
            </p>

            <div className="flex gap-3 mt-7">

              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
              >
                Delete
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Home;
