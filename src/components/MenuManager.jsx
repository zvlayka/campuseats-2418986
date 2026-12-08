import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMenu, addMenuItem, setItemAvailable, deleteMenuItem, setItemTags } from '../services/vendors.js'

const TAGS = ['Halal', 'Spicy', 'Contains nuts', 'Contains seafood', 'Vegetarian', 'Dairy']
const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '', tags: [] }

const toggle = (list, tag) => (list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag])

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) return setError('Name and a price above 0 are required.')
    setError('')
    try { await addMenuItem(vendorId, { ...values, name: values.name.trim(), price }); setValues(EMPTY) }
    catch (err) { setError(err.message) }
  }

  async function handleItemTag(item, tag) {
    try { await setItemTags(vendorId, item.id, toggle(item.tags ?? [], tag)) }
    catch (err) { setError(`Could not change tags: ${err.message}`) }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
            <label><input type="checkbox" checked={item.available}
              onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)} /> Available</label>
            <button type="button" className="link danger" onClick={() => deleteMenuItem(vendorId, item.id)}>Delete</button>
            {/* Week 7 feature: tick this item's dietary tags */}
            <div className="tag-ticks">
              {TAGS.map((tag) => (
                <label key={tag}>
                  <input type="checkbox" checked={(item.tags ?? []).includes(tag)}
                    onChange={() => handleItemTag(item, tag)} /> {tag}
                </label>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {['name', 'description', 'price', 'category', 'photoUrl'].map((f) => (
          <input key={f} name={f} placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
            type={f === 'price' ? 'number' : 'text'} value={values[f]} onChange={handleChange} />
        ))}
        <p className="muted">Dietary tags</p>
        <div className="tag-ticks">
          {TAGS.map((tag) => (
            <label key={tag}>
              <input type="checkbox" checked={values.tags.includes(tag)}
                onChange={() => setValues((prev) => ({ ...prev, tags: toggle(prev.tags, tag) }))} /> {tag}
            </label>
          ))}
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager