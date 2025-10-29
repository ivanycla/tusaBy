import React, { useState, useEffect } from "react";
import { acceptReject, getOrgs } from "../API/Moder/ModerApi";
import styles from "../pageStyle/Moder.module.css";
import {eventApprovving, getEventOnPending} from "../API/Moder/EventApproveReject"
const Moder = () => {
  const [orgsOnPending, setOrgsOnPending] = useState([]);
  const [eventsOnPending,setEventsOnPending]=useState([]);

  const acceptOrRejectClick = async (decision, orgId, token) => {
    try {
      const result = await acceptReject(decision, orgId, token);
      if (result.ok) {
        alert("Действие выполнено успешно!");
        
        const updatedOrgs = await getOrgs(token);
        setOrgsOnPending(Array.isArray(updatedOrgs) ? updatedOrgs : updatedOrgs?.data || []);
      } else {
        alert("Произошла ошибка: " + result.error?.message);
      }
    } catch (error) {
      console.log("error", error);
      alert("Произошла ошибка при выполнении действия");
    }
  };
  


  const acceptOrRejectEvent = async (decision, eventId, token) => {
    try {
      const result = await eventApprovving(decision, eventId, token);
      if (result.ok) {
        alert("Действие выполнено успешно!");
        
        const updatedEvents = await getEventOnPending(token);
        setOrgsOnPending(Array.isArray(updatedEvents) ? updatedEvents : updatedEvents?.data || []);
      } else {
        alert("Произошла ошибка: " + result.error?.message);
      }
    } catch (error) {
      console.log("error", error);
      alert("Произошла ошибка при выполнении действия");
    }
  };


  const getEventsPending = async () =>{
    const token = localStorage.getItem("adminToken");
    try{
      const events = await getEventOnPending(token);
      setEventsOnPending(Array.isArray(events) ? events : events?.data || []);
    }
    catch(e){
      console.log("error",e);
      setEventsOnPending([]);
    }
  }

  useEffect(() => {
    const getOrgsPending = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          console.error("Token not found");
          return;
        }
        
        const orgs = await getOrgs(token);
        setOrgsOnPending(Array.isArray(orgs) ? orgs : orgs?.data || []);
      } catch (e) {
        console.log("error", e);
        setOrgsOnPending([]);
      }
    };
    getOrgsPending();
  }, []);
  useEffect(()=>{
    getEventsPending();
  },[]);


  return (
    <div>
      {orgsOnPending.length === 0 ? (
        <p>Нет организаций на модерации</p>
      ) : (
        //вынести в комп 
        orgsOnPending.map((org, idx) => (
          <div key={org.id || idx} className={styles.card}>
            <h2 className={styles.title}>Организация</h2>

            <div className={styles.row}>
              <span className={styles.label}>Имя:</span>
              <span className={styles.value}>{org.name}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>Email:</span>
              <span className={styles.value}>{org.email}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>Юридическое название:</span>
              <span className={styles.value}>{org.legalName}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>УНП:</span>
              <span className={styles.value}>{org.unp}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>Юридический адрес:</span>
              <span className={styles.value}>{org.legalAddress}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>Название банка:</span>
              <span className={styles.value}>{org.bankName}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>БИК:</span>
              <span className={styles.value}>{org.bankBik}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>IBAN:</span>
              <span className={styles.value}>{org.bankIban}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.label}>Документ:</span>
              <span className={styles.value}>{org.fileName || "passport.pdf"}</span>
            </div>
            
            <div>
              <button onClick={() => acceptOrRejectClick("accept", org.id, localStorage.getItem("adminToken"))}>
                Одобрить
              </button>
              <button onClick={() => acceptOrRejectClick("reject", org.id, localStorage.getItem("adminToken"))}>
                Отклонить
              </button>
            </div>
          </div>
        ))
      )}
      <div>
      {eventsOnPending.length === 0 ?(
        <p>нет мероприятий</p>
      ):(
        eventsOnPending.map((event,idx)=>(
          <div key={event.id || idx} className={styles.card}>
  <h2 className={styles.title}>Мероприятие</h2>

  <div className={styles.row}>
    <span className={styles.label}>Название:</span>
    <span className={styles.value}>{event.title}</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Описание:</span>
    <span className={styles.value}>{event.description}</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Дата и время:</span>
    <span className={styles.value}>
      {new Date(event.eventDateTime).toLocaleString('ru-RU')}
    </span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Цена:</span>
    <span className={styles.value}>{event.price} BYN</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Возрастное ограничение:</span>
    <span className={styles.value}>{event.ageLimit}+</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Город:</span>
    <span className={styles.value}>{event.location.city}</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Адрес:</span>
    <span className={styles.value}>{event.location.address}</span>
  </div>

  <div className={styles.row}>
    <span className={styles.label}>Координаты:</span>
    <span className={styles.value}>
      {event.location.latitude}, {event.location.longitude}
    </span>
  </div>

  <div>
    <button onClick={() => acceptOrRejectEvent("approve", event.id, localStorage.getItem("adminToken"))}>
      Одобрить
    </button>
    <button onClick={() => acceptOrRejectEvent("reject", event.id, localStorage.getItem("adminToken"))}>
      Отклонить
    </button>
  </div>
</div>
        ))
        
      )}
      </div>
    </div>
  );
};

export default Moder;