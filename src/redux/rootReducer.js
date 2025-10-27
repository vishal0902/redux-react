import { combineReducers } from "redux";
import pizzaReducer from "./pizza/pizzaReducer";
import burgerReducer from "./burger/burgerReducer";
import productReducer from "./product/productReducer";

const rootReducer = combineReducers({pizza: pizzaReducer, burger: burgerReducer, product: productReducer});

export default rootReducer;