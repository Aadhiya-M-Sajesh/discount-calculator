import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div>
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">Discount calculator</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to={'/'} style={{marginRight:'50px',textDecoration:'none', color:'black'}}>Home</Link>
            <Link to={'/discount'} style={{marginRight:'50px',textDecoration:'none', color:'black'}}>Discount</Link>
            {/* <Nav.Link href="/">Home</Nav.Link> */}
            {/* <Nav.Link href="/discount">Discount</Nav.Link> */}
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header