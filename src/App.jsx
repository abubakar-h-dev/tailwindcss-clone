import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Next from './Components/Next';
import Last from './Components/Last';


function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Next />
      <About />
      <Last />
    </>
  );
}

export default App;
