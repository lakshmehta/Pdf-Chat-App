import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UploadCard from "./components/UploadCard";
import PdfWithChatView from "./components/PdfWithChatView";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UploadCard />} />
        <Route path="/view/:fileName" element={<PdfWithChatView />} />
      </Routes>
    </Router>
  );
}

export default App;
