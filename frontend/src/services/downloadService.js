import apiClient from '../api/apiClient'

export async function fetchDownload(url) {
  try {
    const response = await apiClient.post('/download', { url })
    if (!response?.data?.success) {
      throw new Error(response?.data?.message || 'Unable to fetch video details.')
    }
    return response.data
  } catch (err) {
    if (!err?.response) {
      throw new Error(
        'Unable to reach the server. Please make sure the backend is running and try again.',
        { cause: err },
      )
    }
    const message =
      err.response?.data?.message || 'Unable to fetch this TikTok video right now. Please try again.'
    throw new Error(message, { cause: err })
  }
}
