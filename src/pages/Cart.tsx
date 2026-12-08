import { useCartStore } from '../store/cartStore'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'





function Cart() {
    const items = useCartStore((state) => state.items)
    const increaseQuantity = useCartStore((state) => state.increaseQuantity)
    const decreaseQuantity = useCartStore((state) => state.decreaseQuantity)
    const removeFromCart = useCartStore((state) => state.removeFromCart)
    const grandTotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      )
      if (items.length === 0) {
        return (
          <div className="mx-auto max-w-4xl px-4 py-16 text-center">
            <div className="bg-[#151D32] border border-slate-700 rounded-xl p-10">
      
              <h1 className="text-3xl font-bold text-white mb-4">
                Your Cart is Empty
              </h1>
      
              <p className="text-slate-400 mb-6">
                Your next gaming upgrade is waiting for you!
              </p>
      
              <Link
                to="/"
                className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg px-6 py-3 transition-colors"
              >
                Continue Shopping
              </Link>
      
            </div>
          </div>
        )
      }
    return (
        <div className='mx-auto max-w-4xl px-4 py-8'>
            <h1 className="text-3xl font-bold mb-6"> Your Cart</h1>
            {items.map((item,) => (
   <Card key={item.id} className= "mb-4 bg-[#151D32] border-slate-700 text-white">
    <CardContent className= "flex items-center gap-4">
    <img
  src={item.images}
  alt={item.name}
  className="w-24 h-24 object-contain bg-white rounded-lg p-2 shrink-0"
/>   
<div>
    <h2 className="text-lg font-bold text-white">
        {item.name}
    </h2>
    <p className="text-xl font-bold text-violet-400 mb-3">
        ₱{item.price.toLocaleString()}
    </p>
    <div className="flex items-center gap-3">
  <Button
    onClick={() => decreaseQuantity(item.id)}
    disabled={item.quantity === 1}
    className="bg-slate-700 hover:bg-violet-600 text-white"
  >
    -
  </Button>

  <span className="font-bold text-lg">
    {item.quantity}
  </span>

  <Button
    onClick={() => increaseQuantity(item.id)}
    className="bg-slate-700 hover:bg-violet-600 text-white"
  >
    +
  </Button>
</div>
</div>
<Button
  variant="ghost"
  onClick={() => removeFromCart(item.id)}
  className="ml-auto text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
>
  Remove
</Button>
  </CardContent>
  </Card>
))}

<div className="bg-[#151D32] rounded-xl border border-slate-700 mt-6 p-6 flex justify-between items-center">
  <h2 className="text-xl font-bold text-white">
    Grand Total
  </h2>

  <p className="text-3xl font-bold text-violet-400">
    ₱{grandTotal.toLocaleString()}
  </p>
</div>
</div>
        
    )
}

export default Cart
