import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./page/Login.page"
import Home from "./page/Home.page"
import RegisterForm from "./components/Auth/RegisterForm"
import MainLayout from "./layouts/main.layout"

function App() {
  return (

    <Routes>
      <Route element={<MainLayout />}>
        {/* root route */}
        <Route path="/" element={<Home />} />

        {/* auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterForm />} />
      </Route>
    </Routes>

  )
}

export default App
