import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => {
  const {cartItemDetails} = props
  const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

  return (
    <CartContext.Consumer>
      {value => {
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          removeCartItem,
        } = value

        const onClickDecrement = () => {
          decrementCartItemQuantity(id)
        }

        const onClickIncrement = () => {
          incrementCartItemQuantity(id)
        }

        const onClickRemove = () => {
          removeCartItem(id)
        }

        const totalPrice = price * quantity

        return (
          <li className="cart-item">
            <img src={imageUrl} alt={title} className="cart-product-image" />

            <div className="cart-item-details-container">
              <div className="cart-item-header">
                <p className="cart-product-title">{title}</p>
                <p className="cart-product-brand">by {brand}</p>
              </div>

              <div className="cart-quantity-container">
                <button
                  type="button"
                  className="quantity-controller-button"
                  onClick={onClickDecrement}
                  data-testid="minus"
                >
                  <BsDashSquare className="quantity-controller-icon" />
                </button>
                <p className="cart-quantity">{quantity}</p>
                <button
                  type="button"
                  className="quantity-controller-button"
                  onClick={onClickIncrement}
                  data-testid="plus"
                >
                  <BsPlusSquare className="quantity-controller-icon" />
                </button>
              </div>

              <div className="cart-price-remove-container">
                <p className="cart-total-price">Rs {totalPrice}/-</p>
                <button
                  type="button"
                  className="remove-button"
                  onClick={onClickRemove}
                  data-testid="remove"
                >
                  <AiFillCloseCircle className="remove-icon" />
                </button>
              </div>
            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartItem
