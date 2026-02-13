import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import LibraryPage from "./pages/LibraryPage";
import PersonPage from "./pages/PersonPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
     <nav className="nav">
  <h2 className="logo">React Experiments</h2>

  <div className="nav-links">
    <Link to="/product">Product</Link>
    <Link to="/library">Library</Link>
    <Link to="/person">Person</Link>
  </div>
</nav>


      <Routes>
        <Route path="/product" element={<ProductPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/person" element={<PersonPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
