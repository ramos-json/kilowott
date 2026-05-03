import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

export function useCustomers(search) {
  return useQuery({
    queryKey: ['customers', search],
    queryFn: () => api.get('/customers', { params: { search } }).then((r) => r.data),
    staleTime: 30_000,
  });
}

export function useCustomer(id) {
  return useQuery({
    queryKey: ['customer', id],
    queryFn: () => api.get(`/customers/${id}`).then((r) => r.data),
    enabled: !!id,
  });
}

export function useCustomerOrders(id) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: () => api.get(`/customers/${id}/orders`).then((r) => r.data),
    enabled: !!id,
  });
}

export function useNotes(customerId) {
  return useQuery({
    queryKey: ['notes', customerId],
    queryFn: () => api.get(`/customers/${customerId}/notes`).then((r) => r.data),
    enabled: !!customerId,
  });
}

export function useAddNote(customerId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (note) =>
      api.post(`/customers/${customerId}/notes`, note).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries(['notes', customerId]),
  });
}

export function useDeleteNote(customerId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (noteId) => api.delete(`/notes/${noteId}`),
    onSuccess: () => qc.invalidateQueries(['notes', customerId]),
  });
}

export function useResolveNote(customerId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (noteId) => api.patch(`/notes/${noteId}/resolve`).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries(['notes', customerId]),
  });
}

export function useTags(customerId) {
  return useQuery({
    queryKey: ['tags', customerId],
    queryFn: () => api.get(`/customers/${customerId}/tags`).then((r) => r.data),
    enabled: !!customerId,
  });
}

export function useAddTag(customerId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (label) =>
      api.post(`/customers/${customerId}/tags`, { label }).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries(['tags', customerId]),
  });
}

export function useDeleteTag(customerId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (tagId) => api.delete(`/tags/${tagId}`),
    onSuccess: () => qc.invalidateQueries(['tags', customerId]),
  });
}
