import React, {useState} from 'react'
import { orderPizza } from '../redux'
import { connect } from 'react-redux'
import Count from './Count';

function Pizza(props) {
    const [count, setCount] =  useState(1)
    
    console.log(props.pizzaBase);
    
    // function handleOrderPlaced () {
    //     console.log('clicked');
    //     props.orderPizza();        
    // }
    
        
    return (
    <div className='container'>
        <h1> Pizzbase in the kitchen : {props.pizzaBase} </h1>
        {/* <Count count={count} setCount={setCount} /> */}
        <input className='count-input' type='number' value={count} onChange={e=>setCount(e.target.value)} />
        <button onClick={()=>props.orderPizza(count)} className='btn'> Order Pizza </button>
    </div>
  )
}

const mapStateToProps = (state) => {
    return {
        pizzaBase: state.pizza.pizzaBase
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        orderPizza : (order_count) => dispatch(orderPizza(order_count))
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Pizza);