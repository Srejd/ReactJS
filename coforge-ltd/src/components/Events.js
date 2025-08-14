import React, { Component } from 'react'

export default class Events extends Component {
    constructor(props){
        super(props);

        this.state={
            organization:'',
            location:''
        };
    }
        // event handlers
        changeTextOrganization(e){
            this.setState({organization:e.target.value});
        }

        changeTextLocation=(e) => {
            this.setState({location:e.target.value});
        }
  render() {
    return (
       <div style={{color:'brown',backgroundColor:'khaki',width:'700px',
           marginLeft: "auto",marginRight: "auto"
             }}>
        <h1>React Events</h1>
        <ul>
            <li>An event is an action that could be triggered as a result of the 
                user action or system generated event. For example, a mouse click, 
                loading of a web page, pressing a key, window resizes, 
                and other interactions are called events.
            </li>
            <li>
            React has its own event handling system which is very similar to 
            handling events on DOM elements. The react event handling system is
             known as Synthetic Events. The synthetic event is a cross-browser 
             wrapper of the browser's native event.
            </li>
            <li>React events are named as camelCase instead of lowercase.
            With JSX, a function is passed as the event handler instead of a string.
            
            </li>
        </ul>

        <h1>Event Handling</h1>
        <label>Enter Organization Name :</label>
        <input type="text" id="organization" onChange={this.changeTextOrganization.bind(this)}/>
        <h2>Your Organization is : { this.state.organization}</h2>

        <label>Enter Location :</label>
        <input type="text" id="location" onChange={this.changeTextLocation.bind(this)}/>
        <h2>Your Location is : { this.state.location}</h2>
        
        </div>
    )
  }
}
