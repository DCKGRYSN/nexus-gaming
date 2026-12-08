import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'

function Navbar() {
    const items = useCartStore((state) => state.items)
    const cartCount = items.reduce(
        (total, item) => total + item.quantity,
        0
      )
  return (
    <nav className="bg-[#151D32] border-b border-slate-700 px-4 py-4">
      <div className="mx-auto max-w-6xl flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-violet-400">
          NEXUS GAMING
        </Link>

        <Link to="/cart" className="flex items-center gap-2 text-white">
            Cart
            <span className="bg-violet-600 rounded-full px-2 py-1 text-xs font-bold">
                {cartCount}
            </span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar