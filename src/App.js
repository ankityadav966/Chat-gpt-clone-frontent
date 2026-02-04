import { BrowserRouter, Routes, Route } from "react-router-dom";
import ChatPage from "./pages/ChatPage";
import BuilderPage from "./pages/BuilderPage";
import AppLayout from "./pages/AppLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Route */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<ChatPage />} />
          <Route path="/builder" element={<BuilderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
