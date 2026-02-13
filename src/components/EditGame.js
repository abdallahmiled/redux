import React from 'react'
import { useState } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import { useDispatch } from 'react-redux';
import { editegame } from '../redux/gameSlice';



function EditGame({el}) {
     const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
 
  const [Edited, setEdited] = useState({
    id:el.id,
    name:el.name,
    description:el.description,
    img:el.img
  })
    const dispatch=useDispatch();
  return (
     <>
      <Button variant="primary" onClick={handleShow}>
        Edit
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit game</Modal.Title>
        </Modal.Header>
        <Modal.Body>
     <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game name</Form.Label>
        <Form.Control type="text" placeholder={el.name} onChange={(e)=>setEdited({...Edited,name:e.target.value})}/>
        
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game description</Form.Label>
        <Form.Control type="text" placeholder={el.description} onChange={(e)=>setEdited({...Edited,description:e.target.value})}/>
        
      </Form.Group><Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Game img</Form.Label>
        <Form.Control type="text" placeholder={el.img} onChange={(e)=>setEdited({...Edited,img:e.target.value})} />
        
      </Form.Group>
      </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=>{dispatch(editegame({id:el.id,Edited}));handleClose()}}>
            Edit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditGame