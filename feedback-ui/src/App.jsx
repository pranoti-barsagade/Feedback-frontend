import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddFeedback from "./components/AddFeedback";
import FeedbackList from "./components/FeedbackList";
import "./styles/feedback.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<FeedbackList />} />
        <Route path="/add" element={<AddFeedback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
