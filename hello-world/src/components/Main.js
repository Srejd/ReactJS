import React, { Component } from 'react'

export default class Main extends Component {
  render() {
    return (
      <div  style={{
                justifyContent: 'Center',
                alignItems: 'Right',
                height: '100vh',
                color:'white',
                backgroundColor:'crimson'
              }}>
        <h1>Welcome to Wells Fargo</h1>
        <br></br>
         <img src={'images/coforge.jpg'}
                height={'400px'} width={'600px'} alt={'Wells Fargo'}/>
        <h2>{20+40}</h2>
      </div>   
    )
  }
}
