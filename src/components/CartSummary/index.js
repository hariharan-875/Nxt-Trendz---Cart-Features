// Write your code here
import './index.css'

const CartSummary = props => {
  const {cartList} = props

  const totalAmount = cartList.reduce(
    (acc, eachItem) => acc + eachItem.price * eachItem.quantity,
    0,
  )

  const totalItems = cartList.length

  return (
    <div className="cart-summary-container">
      <h1 className="order-total-text">
        Order Total: <span className="total-price">Rs {totalAmount}/-</span>
      </h1>
      <p className="items-count">{totalItems} Items in cart</p>
      <button type="button" className="checkout-button">
        Checkout
      </button>
    </div>
  )
}

export default CartSummary
