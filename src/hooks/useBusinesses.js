import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

const fetchBusinesses = async () => {
    try {
      const endpoint = '/businesses/all'
      const { data } = await api.get(endpoint)
      return Array.isArray(data) ? data : []
    } catch (error) {
      console.log('fetch error:', error)
      return []
    }
  
}

export function useBusinesses() {
  return useQuery({
    queryKey: ['businesses'],
    queryFn: fetchBusinesses,
    staleTime: 5 * 60 * 1000,
  })
}

