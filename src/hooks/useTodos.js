import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../api/todoApi';

export const useTodos = (page) => {
  const queryClient = useQueryClient();

  const todosQuery = useQuery({
    queryKey: ['todos', page],
    queryFn: () => api.fetchTodos(page),
  });

  const addMutation = useMutation({
    mutationFn: api.addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => api.updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: api.removeTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }
  });

  return { todosQuery, addMutation, updateMutation, deleteMutation };
};
