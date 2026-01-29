import { useEffect, useState } from "react";
import { getAllFeedbacks, deleteFeedback } from "../api/feedbackApi";
import "../styles/feedback.css";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState("");

  const loadFeedbacks = async () => {
    try {
      const res = await getAllFeedbacks();
      setFeedbacks(res.data);
    } catch (err) {
      setError("Unable to load feedbacks");
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const handleDelete = async (id) => {
    const userId = prompt("Enter userId to delete:");
    if (!userId) return;

    try {
      await deleteFeedback(id, userId);
      loadFeedbacks();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="feedback-container">
      <div className="feedback-header">
        <h2>Customer Feedback</h2>
        <p>See what users are saying about our products</p>
      </div>

      {error && <p className="feedback-message">{error}</p>}

      {feedbacks.length === 0 ? (
        <p className="feedback-message">No feedbacks available</p>
      ) : (
        <div className="feedback-grid">
          {feedbacks.map((f) => (
            <div key={f.feedbackId} className="feedback-card">
              <div className="feedback-rating">
                {"⭐".repeat(f.rating)}
              </div>

              <div className="feedback-comment">
                {f.comment || "No comment provided"}
              </div>

              {/* ✅ PRODUCT NAME */}
            <div className="feedback-meta product-name">
              🛍️ {f.productName}
            </div>
              <button onClick={() => handleDelete(f.feedbackId)}>
                Delete Feedback
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;
