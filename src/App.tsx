import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Portfolio from "./pages/Portfolio";
import StockChart from "./pages/StockChart";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <nav style={{ margin: "10px", padding: "10px", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "15px", textDecoration: "none", color: "#1976d2", fontWeight: "bold" }}>
          Portfolio
        </Link>
        <Link to="/chart" style={{ textDecoration: "none", color: "#1976d2", fontWeight: "bold" }}>
          Stock Chart
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/chart" element={<StockChart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

