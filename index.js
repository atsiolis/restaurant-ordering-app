import { menuArray } from "./data.js";

const cardNumber = document.getElementById('card-number')
const cardName = document.getElementById('card-name')
const cardCvv = document.getElementById('card-cvv')

const orderItems = []

document.addEventListener('click', function (e) {
    if (e.target.dataset.add) {
        handleAddItem(e.target.dataset.add)
    } else if (e.target.dataset.remove) {
        handleRemoveItem()
    } else if (e.target.id === 'checkout-btn') {
        document.getElementById('modal').classList.toggle('hidden')
    } else if (e.target.id === 'close-modal') {
        document.getElementById('modal').classList.toggle('hidden')
    } else if (e.target.id === 'pay-btn') {
        handlePay()
    }
})

function handleAddItem(itemId) {
    orderItems.unshift(Number(itemId))
    renderOrder()
}

function handleRemoveItem(itemId) {
    const index = orderItems.indexOf(Number(itemId))
    orderItems.splice(index, 1)
    console.log(orderItems);
    renderOrder()
}

function handlePay() {
    if (cardNumber.value && cardName.value && cardCvv.value) {
        document.getElementById('modal').classList.toggle('hidden')
        document.getElementById('checkout-container').classList.add('hidden')
        document.getElementById('complete').innerHTML = `<h3 class="order-complete-header">Thanks, ${cardName.value}! Your order is on its way!</h3>`
        document.getElementById('complete').classList.toggle('hidden')
    }
}

function renderOrder() {
    const checkoutContainer = document.getElementById('checkout-container')

    if (!orderItems.length) {
        checkoutContainer.innerHTML = ''
    } else {
        let totalPrice = 0
        let checkoutItemsHtml = ''
        orderItems.forEach(function (itemId) {
            const targetItem = menuArray.filter(function (item) {
                return item.id === itemId
            })[0]

            totalPrice += targetItem.price
            checkoutItemsHtml += `
                    <div class="checkout-item">
                        <h3 class="item-name">${targetItem.name}</h3>
                        <button class="remove-item-button" data-remove='${targetItem.id}'><span data-remove='${targetItem.id}'>remove</span></button>
                        <p class="price">$${targetItem.price}</p>
                    </div>`
        })
        checkoutContainer.innerHTML = `<h3 class="order-label">Your Order</h3>
            <div class="checkout-items">${checkoutItemsHtml}</div>
                <div class="checkout-total">
                    <p class="total-label">Total price</p>
                    <p class="total-price">$${totalPrice}</p>
                </div>
            <button class="checkout-button" id='checkout-btn'>Checkout</button>`
    }
}

function renderMenu(menuArray) {
    const menuContainer = document.getElementById('menu-container')
    const menuHtml = menuArray.map(function (item) {
        const { name, ingredients, id, price, emoji } = item
        return `
        <div class="menu-item">
          <p class="emoji">${emoji}</p>
          <div class="item-info">
            <h3 class="item-name">${name}</h3>
            <p class="ingredients">${ingredients.join(', ')}</p>
            <p class="price">$${price}</p>
          </div>
          <button class="add-item-button" data-add="${id}"><span data-add="${id}">+</span></button>
        </div>`
    }).join('')
    menuContainer.innerHTML = menuHtml
}


renderMenu(menuArray)