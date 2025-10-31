import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function LandingPage() {
  return (
    <div >
        <Container >
      <Row>
        <Col>
        <img src="https://codexcoach.com/app/uploads/2023/02/1909.i506.015.P.m009.c20-1024x1024.jpg" width={"500px"} alt="" style={{marginTop:'100px'}} />
        </Col>
        <Col>
        <h1 style={{marginTop:'50px', textAlign:'center', color:'green'}}>Discount Calculator</h1>
        <br />
        <h5 style={{textAlign:'center'}}>This discount calculator lets you find the reduced price of a product and the amount of money you save. You can also use it in reverse and calculate the discount or the original price.</h5>
        </Col>
      </Row>
      
    </Container>
    <br /><br />
  
    </div>
  )
}

export default LandingPage