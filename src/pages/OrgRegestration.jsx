import React, { useState } from "react";
import { ApiOrgRegistration } from "../API/Regestration/ApiOrgRegestration";
import { useNavigate } from "react-router-dom";
import styles from "../pageStyle/OrgRegestration.module.css"

const OrgRegistration = () => {
  const [inputData, setInputData] = useState({});
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const validate = () => {
    const newErrors = {};
    if (!inputData.name) newErrors.name = "Укажите имя";
    if (!inputData.email || !/^\S+@\S+\.\S+$/.test(inputData.email)) newErrors.email = "Введите корректный email";
    if (!inputData.password || inputData.password.length < 6) newErrors.password = "Пароль должен быть не менее 6 символов";
    if (!inputData.legalName) newErrors.legalName = "Укажите юридическое название";
    if (!inputData.unp || !/^\d{9}$/.test(inputData.unp)) newErrors.unp = "УНП должен содержать 9 цифр";
    if (!inputData.legalAddress) newErrors.legalAddress = "Укажите юридический адрес";
    if (!inputData.bankName) newErrors.bankName = "Укажите название банка";
    if (!inputData.bankBik) newErrors.bankBik = "Укажите БИК";
    
    if (!file) newErrors.file = "Прикрепите документ";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  try {
    const response = await ApiOrgRegistration(inputData, file);
    if (response.token) {
      alert("Регистрация прошла успешно");
      localStorage.setItem("orgToken", response.token);
      navigate("/main");
    }
  } catch (e) {
    console.log("error", e);
    alert(`Ошибка регистрации: ${e.message}`); // Показываем ошибку пользователю
  }
};

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Регистрация организатора</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Имя:
          <input type="text" name="name" placeholder="Иван" onChange={handleInputChange} className={styles.input} />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </label>

        <label className={styles.label}>
          Email:
          <input type="email" name="email" placeholder="ivan@example.com" onChange={handleInputChange} className={styles.input} />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </label>

        <label className={styles.label}>
          Пароль:
          <input type="password" name="password" placeholder="Минимум 6 символов" onChange={handleInputChange} className={styles.input} />
          {errors.password && <span className={styles.error}>{errors.password}</span>}
        </label>

        <label className={styles.label}>
          Юридическое название:
          <input type="text" name="legalName" placeholder="ИП Иванов И.И." onChange={handleInputChange} className={styles.input} />
          {errors.legalName && <span className={styles.error}>{errors.legalName}</span>}
        </label>

        <label className={styles.label}>
          УНП:
          <input type="text" name="unp" placeholder="123456789" onChange={handleInputChange} className={styles.input} />
          {errors.unp && <span className={styles.error}>{errors.unp}</span>}
        </label>

        <label className={styles.label}>
          Юридический адрес:
          <input type="text" name="legalAddress" placeholder="г. Минск, ул. Примерная, 1" onChange={handleInputChange} className={styles.input} />
          {errors.legalAddress && <span className={styles.error}>{errors.legalAddress}</span>}
        </label>

        <label className={styles.label}>
          Название банка:
          <input type="text" name="bankName" placeholder="Беларусбанк" onChange={handleInputChange} className={styles.input} />
          {errors.bankName && <span className={styles.error}>{errors.bankName}</span>}
        </label>

        <label className={styles.label}>
          БИК:
          <input type="text" name="bankBik" placeholder="BAPBBY2X" onChange={handleInputChange} className={styles.input} />
          {errors.bankBik && <span className={styles.error}>{errors.bankBik}</span>}
        </label>

        <label className={styles.label}>
          IBAN:
          <input type="text" name="bankIban" placeholder="BY13BAPB10100000000000000000" onChange={handleInputChange} className={styles.input} />
          {errors.bankIban && <span className={styles.error}>{errors.bankIban}</span>}
        </label>

        <label className={styles.label}>
          Документ для верификации:
          <input type="file" onChange={handleFileChange} className={styles.input} />
          {errors.file && <span className={styles.error}>{errors.file}</span>}
        </label>

        <button type="submit" className={styles.button}>Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default OrgRegistration;
