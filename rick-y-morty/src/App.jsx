import 'bootstrap/dist/css/bootstrap.min.css';
import MiApi from './components/MiApi';
import './index.css';

function App() {
  return (
    <div className="container mt-4">
      <header className="text-center mb-4">
        <h1>Rick y Morty Api</h1>
      </header>

      <MiApi />

      <footer className="text-center mt-4 mb-4">
        <p>Rick y Morty Hola Mundo</p>
      </footer>
    </div>
  );
}

export default App;
