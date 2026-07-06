import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Analyzer from "./pages/Analyzer";
import Generator from "./pages/Generator";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyzer" element={<Analyzer />} />
        <Route path="/generator" element={<Generator />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;