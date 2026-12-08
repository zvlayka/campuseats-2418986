import { useParams, useSearchParams, Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import MenuList from '../components/MenuList.jsx'
import TagFilter from '../components/TagFilter.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

// Week 5 feature: dietary tags remembered per user (key ce-diet-<uid>)
function VendorPage() {
  const { user, loading } = useAuth()
  if (loading) return <Loading />
  if (!user) return <VendorMenu />  // guest: filter works, nothing saved
  // key={user.uid} rebuilds this part when the user changes,
  // so useLocalStorage reads the new user's value, not the old one
  return <SignedInVendorMenu key={user.uid} uid={user.uid} />
}

function SignedInVendorMenu({ uid }) {
  const [savedTags, setSavedTags] = useLocalStorage('ce-diet-' + uid, [])
  return <VendorMenu savedTags={savedTags} onSaveTags={setSavedTags} />
}

function VendorMenu({ savedTags = [], onSaveTags }) {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()
  const [searchParams, setSearchParams] = useSearchParams()

  // URL wins if it has tags; otherwise use the signed-in user's saved tags
  const selectedTags = searchParams.has('tag')
    ? searchParams.getAll('tag')
    : savedTags

  function handleToggleTag(tag) {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    setSearchParams(next.map((t) => ['tag', t]))
    onSaveTags?.(next)  // only signed-in users have onSaveTags
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card">
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">No vendor has the id “{id}”.</p>
        <Link to="/">Back to vendors</Link>
      </div>
    )
  }

  const allTags = [...new Set(vendor.menu.flatMap((item) => item.tags ?? []))]

  // Ignore saved tags this vendor doesn't have, so the menu never looks
  // empty with no box to untick
  const activeTags = selectedTags.filter((t) => allTags.includes(t))

  const visibleItems = vendor.menu.filter((item) =>
    activeTags.every((tag) => (item.tags ?? []).includes(tag))
  )

  return (
    <section>
      <Link to="/">← All vendors</Link>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <TagFilter
        allTags={allTags}
        selectedTags={activeTags}
        onToggle={handleToggleTag}
      />
      <MenuList items={visibleItems} />
    </section>
  )
}

export default VendorPage