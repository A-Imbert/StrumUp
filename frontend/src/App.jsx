import react from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import LandingPage from "./pages/LandingPage"
import NotFound from "./pages/NotFound"
import ProtectedRoute from "./components/ProtectedRoute"
import TunerPage from "./pages/TunerPage"
import Learn from "./pages/LearnPage"
import Game from "./pages/Game"
function Logout() {
  localStorage.clear()
  return <Navigate to="/login" />
}

function RegisterAndLogout() {
  localStorage.clear()
  return <Register />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/register" element={<RegisterAndLogout />} />
        <Route path="*" element={<NotFound />}></Route>
        <Route path="/learn" element={
          <ProtectedRoute>
            <Learn />
          </ProtectedRoute>
          }
        />
        <Route path="/game/:gameType/:gameNumber/:gameId" element={
          <ProtectedRoute>
            <Game />
          </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
