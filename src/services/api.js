import axios from 'axios'
import Constants from 'expo-constants'

const { apiBaseUrl } = Constants.expoConfig?.extra || {}

export const api = axios.create({
  baseURL: apiBaseUrl || 'https://filega-backend-app-bbbaz.ondigitalocean.app',
  timeout: 15000,
})

