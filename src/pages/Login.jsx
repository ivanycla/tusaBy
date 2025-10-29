import React, { useState } from "react";
import { loginUser } from "../API/Regestration/ApiRegestration";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Login = () => {
  const [inputEmail, setInputEmail] = useState("");
  const [inputPass, setInputPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await loginUser(inputEmail, inputPass);

      if (data?.token) {
        localStorage.setItem("token", data.token);
        navigate("/main"); 
      } else {
        setError("Неверный ответ от сервера");
      }
    } catch (err) {
      setError("Ошибка входа: " + err.message);
    }
  };

  return (
    <div>
      <h2>Вход</h2>
      <form onSubmit={onSubmit}>
        <input
          type="email"
          onChange={(e) => setInputEmail(e.target.value)}
          placeholder="Введите почту"
          value={inputEmail}
          required
        />
        <input
          type="password"
          onChange={(e) => setInputPass(e.target.value)}
          value={inputPass}
          placeholder="Введите пароль"
          required
        />
        <button type="submit">Войти</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <Link  to={"/Registration"} >Зарегистрироваться как пользователь </Link>
      <Link  to={"/orgRegestration"} >Зарегистрироваться как организатор </Link>
    </div>
  );
};

export default Login;
