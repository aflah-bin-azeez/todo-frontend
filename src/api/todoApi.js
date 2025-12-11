import axios from 'axios';

const API = axios.create({ baseURL: 'https://todo-backend-9qco.onrender.com/api' });

export const fetchTodos = (page = 1) => API.get(`/todos?page=${page}`);
export const addTodo = (todo) => API.post('/todos', todo);
export const updateTodo = (id, todo) => API.put(`/todos/${id}`, todo);
export const removeTodo = (id) => API.delete(`/todos/${id}`);
