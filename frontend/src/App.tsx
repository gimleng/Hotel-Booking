import "./App.css";
import AppNavbar from "./components/AppNavbar";
import Hotels from "./components/pages/Hotels";
import MyBooking from "./components/pages/MyBooking";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home";

function App() {
  return (
    <Router>
      <AppNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/booking" element={<MyBooking />} />
        </Routes>
    </Router>
  );
}

export default App;
