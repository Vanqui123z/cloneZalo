import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "../pages/Login";
import AuthLayout from "../components/layout/auth";
import Register from "../pages/Register";
import HomeLayout from "../pages/Home";

const RouterApp = () => {
  return (

    <BrowserRouter>
      <Routes>
          <Route path="home" element={<HomeLayout />} />
        <Route element={<AuthLayout />}>
          <Route path="auth/login" element={<Login />} />
          <Route path="auth/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default RouterApp;