import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/v1';

export const getExams = () => axios.get(`${API_URL}/exams`);
export const getSubjects = (examId) => axios.get(`${API_URL}/subjects/${examId}`);
export const getChapters = (subjectId) => axios.get(`${API_URL}/chapters/${subjectId}`);
export const getQuestions = (chapterId) => axios.get(`${API_URL}/questions/${chapterId}`);
export const submitAnswer = (data) => axios.post(`${API_URL}/submit-answer`, data);
export const getStats = () => axios.get(`${API_URL}/stats`);