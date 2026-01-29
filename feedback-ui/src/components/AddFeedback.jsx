import { useState } from "react";
import { addFeedback } from "../api/feedbackApi";
import "../styles/feedback.css";

const AddFeedback = () => {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [userId, setUserId] = useState("");
  const [productId, setProductId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const feedback = {
      rating,
      comment,
      productId,
    };

    try {
      await addFeedback(userId, feedback);
      alert("✅ Feedback submitted!");
      setRating("");
      setComment("");
      setProductId("");
    } catch (err) {
      alert("❌ Error submitting feedback");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Feedback</h2>
      <p>Share your experience with the product</p>

      <form onSubmit={handleSubmit} className="feedback-form">
        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        >
          <option value="">Select Rating</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐⭐ 2</option>
          <option value="3">⭐⭐⭐ 3</option>
          <option value="4">⭐⭐⭐⭐ 4</option>
          <option value="5">⭐⭐⭐⭐⭐ 5</option>
        </select>

        <textarea
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
};

export default AddFeedback;
