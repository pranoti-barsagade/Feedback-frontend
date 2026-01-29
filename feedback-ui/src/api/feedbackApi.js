import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/feedbacks";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// CREATE FEEDBACK
export const addFeedback = (userId, feedback) =>
  api.post(`/dd?userId=${userId}`, feedback);

// GET ALL FEEDBACKS
export const getAllFeedbacks = () =>
  api.get("/");

// GET FEEDBACK BY ID
export const getFeedbackById = (id) =>
  api.get(`/${id}`);

// GET FEEDBACK BY PRODUCT
export const getFeedbackByProduct = (productId) =>
  api.get(`/product/${productId}`);

// GET FEEDBACK BY USER
export const getFeedbackByUser = (userId) =>
  api.get(`/user/${userId}`);

// DELETE FEEDBACK
export const deleteFeedback = (id, userId) =>
  api.delete(`/${id}?userId=${userId}`);
