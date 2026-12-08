import { products } from '../data/products'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card'
import { Link } from 'react-router-dom'



function ProductListing() {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="text-center py-12 mb-8">
  <p className="text-violet-400 text-sm font-bold tracking-widest mb-3">
    NEXT LEVEL PERFORMANCE
  </p>

  <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
  Upgrade Your Game.
</h1>

  <p className="text-slate-400 text-lg">
    Premium gear. Uncompromising performance.
  </p>
</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> 
          {products.map((product) => (
            <Card
             key={product.id}
              className="bg-[#151D32] border-slate-700 text-white pt-0 overflow-hidden transition-all duration-300 
              hover:border-violet-500 hover:shadow-lg hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              >
              <div className="bg-white rounded-t-xl overflow-hidden">
                <img
                  src={product.images}
                  alt={product.name}
                  className="w-full h-[220px] object-contain p-6"
                />
              </div>
             <CardHeader>
              <CardTitle className="text-white text-xl">{product.name}</CardTitle>
              <CardDescription className="text-slate-400">{product.description}</CardDescription>
             </CardHeader>
            <CardContent>
              <p className="text-violet-400 text-2xl font-bold">₱{product.price.toLocaleString()}</p>
              <Link
              to={`/products/${product.id}`}
               className="block text-center bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg py-3 mt-4 transition-colors"
              >
              View Product
              </Link>
            </CardContent>
          </Card>
        ))}
        </div>
      </div>
    )
  }
  
  
  export default ProductListing