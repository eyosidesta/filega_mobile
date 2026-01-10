import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

const fetchBusiness = async (id) => {
  const { data } = await api.get(`/businesses/${id}`)
  return data
}

export function useBusiness(id) {
  return useQuery({
    queryKey: ['business', id],
    queryFn: () => fetchBusiness(id),
    enabled: Boolean(id),
  })
}

