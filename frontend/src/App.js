import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route

          path="/home"

          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }

        />

        <Route

          path="/about"

          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }

        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;