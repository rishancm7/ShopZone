
import { Routes, Route } from "react-router-dom";
import { CheckCircle, AlertCircle, X } from "lucide-react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import CreateProduct from "./pages/CreateProduct";
import EditProduct from "./pages/EditProduct";

import { useNotification } from "./context/NotificationContext";

function App() {
  const { notification, closeNotification } = useNotification();

  const isError = notification?.type === "error";

  return (
    <>
      <Navbar />

      {/* Toast Notification */}
      {notification && (
        <div
          role="alert"
          className={`fixed top-20 right-5 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-xl text-white min-w-[280px] max-w-[calc(100vw-40px)] animate-in slide-in-from-right duration-300 ${
            isError ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {isError ? (
            <AlertCircle size={23} className="shrink-0" />
          ) : (
            <CheckCircle size={23} className="shrink-0" />
          )}

          <p className="font-semibold flex-1">
            {notification.message}
          </p>

          <button
            onClick={closeNotification}
            aria-label="Close notification"
            className="p-1 rounded-lg hover:bg-white/20 transition"
          >
            <X size={19} />
          </button>
        </div>
      )}

      <main className="md:ml-64">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/create" element={<CreateProduct />} />
          <Route path="/edit/:id" element={<EditProduct />} />

          <Route
            path="*"
            element={
              <h1 className="text-center text-2xl mt-20">
                404 - Page Not Found
              </h1>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
