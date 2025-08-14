import logo from './logo.svg';
import './App.css';
import Main from './components/Main';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Hello World - Wells Fargo</h1>
      </header>
      <section className='Main'>
        <Main></Main>     {/*render main component*/}
      </section>
       <section className='Footer'>
        <Footer></Footer>     {/*render main component*/}
      </section>
    </div>
  );
}

export default App;
