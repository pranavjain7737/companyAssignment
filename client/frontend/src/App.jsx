
import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Toaster } from "react-hot-toast";
import CreateForm from "./pages/CreateForm";
import MyForms from "./pages/MyForms";
import FormPreview from "./pages/FormPreview";
import Responses from "./pages/Responses";
function App() {

  return (
    <>
    
      <Toaster position="top-right" />

      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-form" element={<CreateForm />} />

        <Route path="/my-forms" element={<MyForms />} />

        <Route path="/form/:id" element={<FormPreview />} />

        <Route path="/responses/:id" element={<Responses />} />

      </Routes>

    </>
  )
}

export default App