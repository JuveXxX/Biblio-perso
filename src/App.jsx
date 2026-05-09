import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BooksProvider } from "./context/BooksContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import BookDetail from "./pages/BookDetail";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <BooksProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/books/:id" element={<BookDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BooksProvider>
    </BrowserRouter>
    
  );/* return <h1 style={{ color: "red", fontSize: "48px" }}>TEST</h1>;*/
};

export default App; 