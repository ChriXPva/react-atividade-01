
import './App.css';
import { CardProps, CardChildren } from './Componentes/componentes';

function App() {
  return (
    <div className="App">
      <h2>Diferença entre Props e Children</h2>

      <div className="container">
        
        <div className="col">
          <h4>Via Props (Estruturado)</h4>
          <CardProps 
            titulo="Cálculo I" 
            descricao="Estudo de limites e derivadas." 
            autor="Christian"
          />
        </div>

        <div className="col">
          <h4>Via Children (Flexível)</h4>
          <CardChildren title="Laboratório de Eletrônica">
            <p><strong>Status:</strong> Ativo</p>
            <img src="https://via.placeholder.com/100" alt="Arduino" />
            <ul>
              <li>Sensor Ultrassônico</li>
              <li>Servo Motor</li>
            </ul>
            <button onClick={() => alert('Iniciando...')}>Ligar Lab</button>
          </CardChildren>
        </div>

      </div>
    </div>
  );
}

export default App;