import { ORDER_BURGER } from "./burgerTypes"

export const orderBurger = (order_count) => {
    return {
        type: ORDER_BURGER,
        payload: order_count
    }
}

