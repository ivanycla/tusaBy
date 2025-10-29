import React, { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ApiUserProfile } from "../API/Profiles/APIUserProfile";
import styles from "../pageStyle/Profile.module.css"

const OrgProfile = () =>{
    const [user, setUser] = useState({});
      const [eventsUser, setUserEvents] = useState([]);
    
      const getInfo = async () => {
        try {
          const info = await ApiUserProfile(localStorage.getItem("orgToken"));
          if (info) {
            setUser({
              email: info.email,
              name: info.name,
              img: info.fale,
              description:info.description
            });
            // setUserEvents(info.events || []); 
          }
        } catch (error) {
          console.log("Ошибка:", error);
        }
      };
    
      useEffect(() => {
        getInfo();
      }, []);
    const navigate = useNavigate();
    return(
        <div>
            <div className={styles.profileContainer}>
      <p className={styles.logo}>TUSA.BY</p>
      <div className={styles.profileCard}>
        <div className={styles.avatar}></div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{user.name}</p>
          <p className={styles.userEmail}>{user.email}</p>
        </div>
      </div>

      <button className={styles.eventsButton}>Избранные мероприятия</button>

      <div className={styles.cardsContainer}>
        {eventsUser.length > 0 ? (
          eventsUser.map((event, idx) => (
            <img
              key={idx}
              src={event.imageUrl}
              alt={event.title}
              className={styles.cardImg}
            />
          ))
        ) : (
          <>
            <img
              src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843"
              alt="туса"
              className={styles.cardImg}
            />
            <img
              src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843"
              alt="туса"
              className={styles.cardImg}
            />
            <p> {user.description}</p>
          </>
        )}
      </div>
    </div>
            <button onClick={()=>navigate("/redact")}>Редактировать профиль </button>
            <button onClick={()=>navigate("/createEvent")}>Создать мероприятие</button>
        </div>
    )
}

export default OrgProfile