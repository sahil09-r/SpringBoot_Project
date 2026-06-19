import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getErrorMessage } from '../utils/errorHandler'

export const useApi = (fn, options = {}) => {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fn(...args)
      setData(res.data)
      if (options.successMessage) toast.success(options.successMessage)
      options.onSuccess?.(res.data)
      return res.data
    } catch (err) {
      const msg = getErrorMessage(err)
      setError(msg)
      if (options.showError !== false) toast.error(msg)
      options.onError?.(err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fn])

  return { data, loading, error, execute }
}
