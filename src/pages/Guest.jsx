import React from "react"; 
import styles from "../pageStyle/Mainstyles.module.css"
import MapComponent from "../Comp/Map/Map";
import { Link } from "react-router-dom";
import Regestration from "./Regestration";

const Guest = () => {
    return (
        <div className={styles.body}>
            <div className={styles.container}>
            <header className={styles.header}>
                <p className={styles.tusa}>TUSA.BY</p>
                <input 
                    type="text" 
                    className={styles.findInput} 
                    placeholder="Поиск"
                />
                <Link to={"/login"}><button className={styles.enterProfileBtn}>Зарегистрироваться/Войти</button></Link>
            </header>
            <div className={styles.mapContainer}>
                <MapComponent/>
            </div>
            
            
            <div className={styles.buttonsContainer}>
                <button className={styles.filterBtns}>Фильтры</button>
                <button className={styles.filterBtns}>Сортировать</button>
            </div>
            
            <div className={styles.cardsContainer}>
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg}/>
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
            </div>
            </div>
        </div>
    )
}

export default Guest;