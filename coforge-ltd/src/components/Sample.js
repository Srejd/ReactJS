import React, { Component } from 'react'

export default class Sample extends Component {
    state = {
        a: 'Hello',
        name: 'Sreja Dutta',
        age: 23
    };
    /* Event Handling */
    handleButtonClick = () => {
        console.log("Button Click event triggered");
        //Update the state
        this.setState({
            a: "Update State using ReactJs Event Handling",
            age: 25
        });
    };
  render() {
    return (
      <div style={{color:'white',backgroundColor:'crimson',width:'700px',
      marginLeft: "auto",marginRight: "auto"
        }}>
        <h1>State</h1>
        <ul>
            <li>The behavior of the app/component at a given moment in time is defined by the state.</li>
            <li>Components data will be stored in the component’s state.</li>
            <li>This state can be modified based on user action or other action.</li>
            <li>When a component state is changed, React will re-render the component to the browser.</li>
        </ul>
         <h1>{this.state.a}</h1>
         <h2>Name : {this.state.name}</h2>
         <h2>Age : {this.state.age}</h2>
         <hr></hr>
        <h1>Events</h1>
        <button type="button" onClick={this.handleButtonClick}>Click Me</button>

        <h1> State Vs Props</h1>
        <ul>
            <li>Props are immutable i.e. once we set the props then it cannot be 
                changed, while State is an observable object that is used to hold 
                data that may change over time and also used to control the behavior
                 after each and every change.
            </li>
            <li>
            While Props are set by the parent component, State is generally updated 
            by event handlers. 
            </li>
        </ul>
        <br></br>
      </div>
    )
  }
}
