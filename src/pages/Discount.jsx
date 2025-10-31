import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


function Discount() {
    const [price,setPrice]=useState(0)
    const [discount,setdiscount]=useState(0)
    const [data,setData]=useState(0)
    const getData=()=>{
        if(price<=0||discount<=0){
alert("Please enter valid input")
        }
        else{
         const discounts=(price * discount) / 100;
        const result=(price - discounts)
        console.log(result);
        setData(result)
        }
        
    
    }
    return (
        <div>
            <section>
                 <h2 style={{textAlign:'center'}}>Calculate the Discount</h2>
                 <h4 style={{textAlign:'center', color:'red'}}>Calculator to determine The final price after the discount</h4>
                <div className="row">
                    <div className="col-6 p-5">
                        <div className='mx-5 px-5'>
                            <Form>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label >Enter original price</Form.Label>
                                    <Form.Control onChange={(e)=>setPrice(e.target.value)} type="number"  placeholder="original price" />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label >enter discount percentage</Form.Label>
                                    <Form.Control onChange={(e)=>setdiscount(e.target.value)} type="number" placeholder="discount percentage" />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                                </Form.Group>
                                <Button onClick={getData}  variant="primary" type="button">
                                    Calculate
                                </Button>
                            </Form>
                        </div>
                    </div>
                    <div>
                        
                        <div>
                            
                            <h2 style={{textAlign:'center',marginBottom:'50px', color:'green'}}>Final price after Discount: {data}</h2>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Discount