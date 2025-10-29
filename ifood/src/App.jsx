import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import logo1 from'./assets/logo.png'
import Cadastro from "./Cadastro";

function App() {
  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  if (mostrarCadastro) {
    return <Cadastro voltar={() => setMostrarCadastro(false)} />;
  }
  return (
    <>


      <div className="box">
        <img src={logo1} alt="" className="logo1"/>
        <div className="top"></div> 
      </div>



      <div className="card">
        <h1>Login</h1>
        <input type="Usuario" id='Usuario' placeholder="Digite seu usuário"/>
        <input type="Senha" id='Senha' placeholder="Digite sua senha"/>
        <br />
        <label>
          <input type="checkbox" id="chek" /> Manter conectado
        </label>
        <a id="asenha" href="#">Esqueceu a senha?</a>
      <br />
        <button>Entrar</button>

        <p className="login-com">LOGAR COM</p>
      <div className="social-icons">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" />
        <img src="https://cdn-icons-png.flaticon.com/512/731/731985.png" alt="Apple" />
      
        <p className="footer-text">
        NÃO TEM CONTA? <a href="#" onClick={() => setMostrarCadastro(true)}>Inscrever-se</a>
      </p>
      </div>

      </div>
    </>
  )
}

export default App
