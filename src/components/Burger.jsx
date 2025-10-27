import { connect } from 'react-redux'
import { orderBurger } from '../redux/burger/burgerActions';

function Burger(props) {
    
    console.log(props.burgerBuns);
    
    function handleOrderPlaced () {
        console.log('clicked');
        props.orderPizza();        
    }
    
    
    return (
    <div className='container'>
        <h1> Burger buns in the kitchen : {props.burgerBuns} </h1>
        <button onClick={handleOrderPlaced} className='btn'> Order Pizza </button>
    </div>
  )
}

const mapStateToProps = (state) => {
    return {
        burgerBuns: state.burger.burgerBuns
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        orderPizza : () => dispatch(orderBurger())
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Burger);