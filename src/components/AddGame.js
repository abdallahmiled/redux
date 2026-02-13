import React from 'react'
import { useState } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addgame } from '../redux/gameSlice';
import { useDispatch } from 'react-redux';


function AddGame() {
     const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [newgame, setnewgame] = useState ({
    id:Math.random(),
    name : "",
    description:"",
    img:""
  })
  const dispatch=useDispatch();
  return (
     <>
      <Button variant="primary" onClick={handleShow}>
        Add game
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add game</Modal.Title>
        </Modal.Header>
        <Modal.Body>
     <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game name</Form.Label>
        <Form.Control type="text" placeholder="entrer game name" onChange={(e)=>setnewgame({...newgame,name:e.target.value})}/>
        
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game description</Form.Label>
        <Form.Control type="text" placeholder="entrer game description" onChange={(e)=>setnewgame({...newgame,description:e.target.value})}/>
        
      </Form.Group><Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game img</Form.Label>
        <Form.Control type="text" placeholder="entrer game image" onChange={(e)=>setnewgame({...newgame,img:e.target.value})}/>
        
      </Form.Group>
      </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=>{dispatch(addgame(newgame));handleClose()}}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddGame