import axios from "axios";

const API_BASE = "http://127.0.0.1:5000/api/comments";

export const CommentService = {
  getComments(taskId: number) {
    return axios.get(`${API_BASE}/task/${taskId}`);
  },

  createComment(taskId: number, text: string) {
    return axios.post(`${API_BASE}/`, { task_id: taskId, text });
  },

  updateComment(commentId: number, text: string) {
    return axios.put(`${API_BASE}/${commentId}`, { text });
  },

  deleteComment(commentId: number) {
    return axios.delete(`${API_BASE}/${commentId}`);
  },
};
