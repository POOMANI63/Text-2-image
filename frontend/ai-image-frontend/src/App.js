import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Intro from "./pages/intro";
import Login from "./pages/Login";
import Register from "./pages/Signup";
import Dashboard from "./pages/Dashbord";
import Generate from "./pages/Generate";
import History from "./pages/History";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard/:userId" element={<Dashboard />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}

export default App;
