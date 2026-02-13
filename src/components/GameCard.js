import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch } from 'react-redux';
import { deletegame } from '../redux/gameSlice';
import EditGame from './EditGame';
function GameCard({el}) {
  const dispatch=useDispatch()
  return (
    <div className='card'  key={el.id}>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el.img} style={{maxHeight:"350px",minHeight:"300px"}} />
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
        {el.description}
        </Card.Text>
        <Button variant="primary"onClick={()=>dispatch(deletegame({id:el.id}))}>x</Button>
        <EditGame el={el}/>      
      </Card.Body>
    </Card>
    </div>
  )
    
    
}

export default GameCard;