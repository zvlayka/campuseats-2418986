import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useVendor } from '../hooks/useVendor.js'
import { useMenuByTags } from '../hooks/useMenuByTags.js'
import { filterByAllTags } from '../features.js'
import MenuList from '../components/MenuList.jsx'
import TagFilter from '../components/TagFilter.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { user, loading } = useAuth()
  if (loading) return <Loading />
  if (!user) return <VendorMenu />
  return <SignedInVendorMenu key={user.uid} uid={user.uid} />
}

function SignedInVendorMenu({ uid }) {
  const [savedTags, setSavedTags] = useLocalStorage('ce-diet-' + uid, [])
  return <VendorMenu savedTags={savedTags} onSaveTags={setSavedTags} />
}

function VendorMenu({ savedTags = [], onSaveTags }) {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedTags = searchParams.has('tag') ? searchParams.getAll('tag') : savedTags
  const allTags = [...new Set(menu.flatMap((item) => item.tags ?? []))]
  const activeTags = selectedTags.filter((t) => allTags.includes(t)).slice(0, 10)
  const tagKey = activeTags.join('|')

  // Week 6
  const { items: filteredMenu, error: filterError } = useMenuByTags(id, activeTags)

  // Week 8 
  const shown = useMemo(
    () => filterByAllTags(filteredMenu ?? menu, tagKey ? tagKey.split('|') : []),
    [filteredMenu, menu, tagKey],
  )

  function handleToggleTag(tag) {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    setSearchParams(next.map((t) => ['tag', t]))
    onSaveTags?.(next)
  }

  if (loading) return <Loading />
  if (error || filterError) {
    return <ErrorMessage message={error || filterError} onRetry={() => window.location.reload()} />
  }
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  const items = shown.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <TagFilter allTags={allTags} selectedTags={activeTags} onToggle={handleToggleTag} />
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage