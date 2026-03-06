import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavScrollExample from "./Components/Navbar/Navbar.js";
import Header from "./Components/Header/Header.js";
import Footer from './Components/Footer/Footer.js';

function App() {
  return (
    <div className="App">
      <NavScrollExample />
      <main style={{ paddingTop: '70px' }}>
        <Header />
      </main>
      
      <Footer />
      </div>
  );
}

export default App;
