import { FETCH_ERROR, FETCH_REQUEST, FETCH_SUCCESS } from "./productTypes";

const initialState = {
    loading: false,
    error: false,
    products: []
}

const productReducer = (state = initialState, action) => {
    switch(action.type) {
        case FETCH_REQUEST :
            return {
                ...state,
                loading: true 
            }
        case FETCH_SUCCESS: 
            return {
                ...state,
                loading: false,
                products: action.payload
            }
        case FETCH_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default: return state;
    }
}

export default productReducer;

