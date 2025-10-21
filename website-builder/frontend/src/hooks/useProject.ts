import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

interface Project {
  _id: string;
  name: string;
  description?: string;
  type: string;
  data: any;
  settings: any;
  status: string;
  owner: string;
  createdAt: string;
  updatedAt: string;
}

export const useProject = (projectId: string) => {
  const queryClient = useQueryClient();

  const {
    data: project,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      const response = await axios.get(`/projects/${projectId}`);
      return response.data.data;
    },
    enabled: !!projectId,
  });

  const updateProjectMutation = useMutation({
    mutationFn: async (data: Partial<Project>) => {
      const response = await axios.put(`/projects/${projectId}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour');
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.delete(`/projects/${projectId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet supprimé');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la suppression');
    },
  });

  const duplicateProjectMutation = useMutation({
    mutationFn: async (name?: string) => {
      const response = await axios.post(`/projects/${projectId}/duplicate`, { name });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet dupliqué');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la duplication');
    },
  });

  return {
    project,
    isLoading,
    error,
    updateProject: updateProjectMutation.mutate,
    deleteProject: deleteProjectMutation.mutate,
    duplicateProject: duplicateProjectMutation.mutate,
  };
};

export const useProjects = (filters?: {
  page?: number;
  limit?: number;
  status?: string;
  type?: string;
  search?: string;
}) => {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['projects', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value.toString());
        });
      }
      const response = await axios.get(`/projects?${params}`);
      return response.data;
    },
  });

  const createProjectMutation = useMutation({
    mutationFn: async (projectData: {
      name: string;
      description?: string;
      type?: string;
      template?: string;
    }) => {
      const response = await axios.post('/projects', projectData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet créé');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la création');
    },
  });

  return {
    projects: data?.data || [],
    pagination: data?.pagination,
    isLoading,
    error,
    createProject: createProjectMutation.mutateAsync,
    isCreating: createProjectMutation.isPending,
  };
};