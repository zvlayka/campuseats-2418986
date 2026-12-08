import { useEffect, useState } from 'react'
import { subscribeToMenuByTags } from '../services/vendors.js'

// Live filtered menu
export function useMenuByTags(vendorId, tags) {
  const [items, setItems] = useState(null)
  const [error, setError] = useState(null)
  const tagKey = tags.join('|') 

  useEffect(() => {
    if (!tagKey) return
    const unsubscribe = subscribeToMenuByTags(
      vendorId,
      tagKey.split('|'),
      setItems,
      (err) => setError(err.message),
    )
    return unsubscribe
  }, [vendorId, tagKey])

  return { items: tagKey ? items : null, error }
}