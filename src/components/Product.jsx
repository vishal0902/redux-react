// import { connect } from 'react-redux'
import { fetchThunkAction } from "../redux/product/productActions";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

function Product() {
  const productsData = useSelector((state) => state.product);
  const dispatch = useDispatch();
  // console.log(productsData, fetchAction);

  useEffect(() => {
    dispatch(fetchThunkAction());
  }, []);

  return (
    <div className="container">
      {productsData.loading && <h3>Loading...</h3>}
      {productsData.error && <h3>{productsData.error}</h3>}
      {productsData.products &&
        productsData.products.map((p, index) => <h2 key={index}>{p}</h2>)}
    </div>
  );
}

// const mapStateToProps = (state) => {
//     return {
//         productsData: state.product
//     }
// }

// const mapDispatchToProps = (dispatch) => {
//     return {
//         fetchAction : () => dispatch(fetchThunkAction())
//     }
// }

// export default connect(mapStateToProps, mapDispatchToProps)(Product);
export default Product;
