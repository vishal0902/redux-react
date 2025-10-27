import React from 'react'

function Count({count, setCount}) {
    
    return (
    <div className='countBox'>
        <button type='button' onClick = {setCount(count- 1)}> - </button>
        <span>{count}</span>
        <button type='button' onClick = {setCount(count + 1)}> + </button>
    </div>
  )
}

export default Count