import React, { Component } from 'react'
import { Link } from "react-router-dom";
import '../styles/Navbar.css';

export default class navbar extends Component {
  render() {
    return (
      <div>
         <div class="mid">
                <ul class="navbar">
                    <li><Link to="/">HOME</Link></li>
                    <li><Link to="/jsx">JSX</Link></li>
                    <li><Link to="/state">STATE</Link></li>
                    <li><Link to="/events">EVENTS</Link></li>
                    <li><Link to="/login">LOGIN</Link></li>
                    <li><Link to="/hooksdemo">REACT HOOKS</Link></li>
                    <li><Link to="/restapidemo">REST API</Link></li>
                </ul> 
            </div>
      </div>
    )
  }
}
