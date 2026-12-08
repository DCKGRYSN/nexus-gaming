import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import { Button } from '@/components/ui/button'



function ProductDetail() {
    const { id } = useParams()
    const addToCart = useCartStore((state) => state.addToCart)
    const product = products.find((product) => product.id === Number(id))
    if (!product) {
  return <p>Product not found.</p>
}

return (
    <div className="mx-auto max-w-4xl px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white rounded-xl overflow-hidden">
      <img
        src={product.images}
        alt={product.name}
        className="w-full h-64 md:h-96 object-contain p-4"
      />
    </div>
  
      <div>
      <Link
          to="/"
          className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
        >
             ← Back to Products
        </Link>

        <p className="text-sky-400 text-sm font-bold uppercase tracking-widest mt-4">
           {product.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">
          {product.name}
        </h1>
        <p className="text-3xl font-bold text-violet-400 mb-4">
          ₱{product.price.toLocaleString()}
        </p>
        <p className="text-slate-400 text-lg leading-relaxed">
          {product.description}
        </p>
        <p className={`mt-4 font-medium ${
          product.inStock ? 'text-green-400' : 'text-red-400'
        }`}>
          {product.inStock ? '● In Stock' : '● Out of Stock'}
        </p>
        <Button
           onClick={() => addToCart(product)}
            disabled={!product.inStock}
           className="w-full mt-6 bg-violet-600 hover:bg-violet-700 text-white text-lg font-medium h-12 transition-colors"
          >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
        <Link
          to="/cart"
          className="block w-full text-center mt-3 border border-violet-500 text-violet-400 rounded-lg py-3 hover:bg-violet-500/10 transition-colors"
        >
          View Cart
        </Link>
      </div>
    </div>
  )

}

export default ProductDetail