import { ORDER_BURGER } from "./burgerTypes";

const initialState = {
    burgerBuns : 3000
}

const burgerReducer = (state = initialState, action) => {
    switch(action.type) {
        case ORDER_BURGER :
            return {
                ...state,
                burgerBuns: state.burgerBuns - action.payload
            }
        default: return state;
    }
}

export default burgerReducer;

