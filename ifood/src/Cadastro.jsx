import React from "react";
import "./Cadastro.css";
import logo1 from'./assets/logo.png'

function Cadastro({ voltar }) {
  return (

    <>
    <div className="box">
            <img src={logo1} alt="" className="logo1"/>
            <div className="top"></div> 
          </div>
    
    <div className="form-container">
        
      <h1>CADASTRO</h1>
      <br />
      <label id="caixinhas"></label> 
      <input type="text" placeholder="Digite seu nome" />
      <br />
      <label id="caixinhas"></label>
      <input type="email" placeholder="Digite seu e-mail" />
      <br />
      <label id="caixinhas"></label>
      <input type="text" placeholder="Digite seu CPF" />
      <br />
          <label id="caixinhas"></label>
          <input type="text" placeholder="Usuário" />
       <br />
          <label id="caixinhas"></label>
          <input type="password" placeholder="Senha" />

      <button className="btn">CADASTRAR</button>

      <p className="login-com">LOGAR COM</p>
      <div className="social-icons">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" />
        <img src="https://cdn-icons-png.flaticon.com/512/731/731985.png" alt="Apple" />
      </div>

      <p className="footer-text">
        JÁ TEM CONTA? <a href="#" onClick={voltar}>Logar</a>
      </p>
    </div>
    </>
  );
}

export default Cadastro;
