import { Route, Routes } from "react-router-dom";
import "./App.css";
import DashBoard from "./pages/dashboard/dashboard";
import Home from "./pages/home";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Home />}>
          <Route path="/" element={<DashBoard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
