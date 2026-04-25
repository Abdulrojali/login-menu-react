import { Routes, Route } from "react-router-dom";


import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Registers from "./pages/registers";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/registers" element={<Registers />} />

    </Routes>
  );
}

export default App;
