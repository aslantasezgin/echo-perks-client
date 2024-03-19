import React from 'react'
import "./LoginWrapper.css"
import { Col, Form, Row } from 'react-bootstrap'
import { AwardFill } from 'react-bootstrap-icons'

const LoginWrapper = () => {
  return (
    <div className='login-wrapper'>
    <div className='login-content'>
    <span className='login-icon'><AwardFill/> </span>

      <div className='login-form'>
    <h2>LOGIN</h2>
    <form>
      <Row>
      <Col md={12}>
        <Form.Label>Username</Form.Label>
        <Form.Control type="text" />
      </Col>

      <Col md={12}>
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" />
      </Col>

      <Col md={12} className='login-form-btn'>
       <button className='create-btn'>LOGIN</button>
      </Col>
      </Row>
    </form>
    </div>
    </div>

    <div className='login-img'>
    <img src='https://www.thanks.com/wp-content/uploads/2021/03/Prizes-Awards-and-Rewards-Differences-in-Employee-Motivation-1536x688.png'></img>
    </div>
    </div>
  )
}

export default LoginWrapper
