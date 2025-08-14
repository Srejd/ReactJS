import logo from './logo.svg';
import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Sample from './components/Sample';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import Main from './components/Main';
import Events from './components/Events';
import Login from './components/Login';
import HooksDemo from './components/HooksDemo';
import RestAPIDemo from './components/RestAPIDemo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Coforge Technologies</h1>
      </header>
      <div style={{ backgroundImage: "url(/images/coforge.jpg)",
                    backgroundRepeat: 'no-repeat',
                    backgroundSize:'cover', minHeight:'100vh',minWidth:'100vw'}}>
       <Router>
        <Navbar></Navbar>{/*render navbar component*/}
        <Routes> {/* move one page at a time*/}
          <Route exact path='/' element={<Home/>}></Route> { /*define path & related component*/}
          <Route exact path='/jsx' element={<Main/>}></Route> 
          <Route exact path='/state' element={<Sample/>}></Route> 
          <Route exact path='/events' element={<Events/>}></Route>
          <Route exact path='/login' element={<Login/>}></Route> 
          <Route exact path='/hooksdemo' element={<HooksDemo/>}></Route> 
          <Route exact path='/restapidemo' element={<RestAPIDemo/>}></Route> 
        </Routes>
      </Router>
                    
    </div>
    <footer className="Footer">
      <Footer></Footer>
    </footer>
    </div>
  );
}

export default App;
