import { Provider } from "react-redux";
import "./App.css";
import Pizza from "./components/Pizza";
import store from "./redux/store";
import Burger from "./components/Burger";
import Product from "./components/Product";

function App() {
  return (
    <>
      <Provider store={store}>
        {/* <Pizza /> */}
        {/* <Burger /> */}
        <Product />
      </Provider>
    </>
  );
}

export default App;
