import React, {useState} from 'react'
import '../styles/Login.css';
//rafc - Arrow functional component
const Login = () => {

    //define state using useState Hook -ush
    const [username, setUsername] = useState(''); //setUsername is setter method for username
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    //nfn - shortcut to create named arrow function
    const handleLogin = (e) => {
      e.preventDefault();  //prevents component to rerender

      // Dummy login check
    if (username === 'admin' && password === '1234') {
      setMessage('✅ Login Successful!');
    } else {
      setMessage('❌ Invalid username or password.');
    }

    }
    
  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>

  )
}

export default Login
