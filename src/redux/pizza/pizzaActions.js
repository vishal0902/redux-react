import { ORDER_PIZZA } from "./pizzaTypes"

export const orderPizza = (order_count) => {
    return {
        type: ORDER_PIZZA,
        payload: order_count,
    }
}

