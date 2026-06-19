export const getErrorMessage = (error) => {
  if (!error) return 'An unexpected error occurred'
  return (
    error.userMessage ||
    error.response?.data?.message ||
    error.message ||
    'Something went wrong'
  )
}
