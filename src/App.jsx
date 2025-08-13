import NavBar from "./components/NavBar/NavBar";
import Card from "./components/Card/Card"
import "./styles/global.css";

function App() {

    return (
      <div className="container">
        <NavBar/>
        <h1>Destaques</h1>
        <Card/>
      </div>
    );
  }
  
export default App;