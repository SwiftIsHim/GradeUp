import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DeleteAccount from "./pages/DeleteAccount";

export type Page = "home" | "about" | "privacy" | "delete-account";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const page = params.get("page") as Page;
    if (page && ["home", "about", "privacy", "delete-account"].includes(page)) {
      setCurrentPage(page);
    } else {
      setCurrentPage("home");
    }
  }, []);

  useEffect(() => {
    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(window.location.search);
      const page = params.get("page") as Page;
      if (
        page &&
        ["home", "about", "privacy", "delete-account"].includes(page)
      ) {
        setCurrentPage(page);
      } else {
        setCurrentPage("home");
      }
    });
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.history.pushState(null, "", `?page=${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans">
      <Navbar currentPage={currentPage} navigate={navigate} />
      <main>
        {currentPage === "home" && <Home navigate={navigate} />}
        {currentPage === "about" && <About />}
        {currentPage === "privacy" && <PrivacyPolicy />}
        {currentPage === "delete-account" && <DeleteAccount />}
      </main>
      <footer className="border-t border-stone-100 py-10 mt-24">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-400">
          <span>
            © {new Date().getFullYear()} Grade up. All rights reserved.
          </span>
          <div className="flex gap-6">
            <button
              onClick={() => navigate("about")}
              className="hover:text-stone-700 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => navigate("privacy")}
              className="hover:text-stone-700 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate("delete-account")}
              className="hover:text-stone-700 transition-colors"
            >
              Delete Account
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
