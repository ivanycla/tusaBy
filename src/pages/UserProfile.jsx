import React, { useState, useEffect } from "react";
import { ApiUserProfile } from "../API/Profiles/APIUserProfile";
import styles from "../pageStyle/Profile.module.css";
import { deleteFavorites, getFavorites } from "../API/Favorites/FavoriteApi";
import { qrCodesActiveApi, fetchQrCodeImage } from "../API/Payment/PaymentApi";

const UserProfile = () => {
  const [user, setUser] = useState({});
  const [favoriteEvents, setFavoriteEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qrCodes, setQrCodes] = useState([]);
  const [activeTab, setActiveTab] = useState("favorites");
  const [loadingQrCodes, setLoadingQrCodes] = useState(false);
  const [qrCodeImages, setQrCodeImages] = useState({});

  const getInfo = async () => {
    try {
      const info = await ApiUserProfile(localStorage.getItem("token"));
      if (info) {
        setUser({
          email: info.email,
          name: info.name,
        });
      }
    } catch (error) {
      console.log("Ошибка:", error);
    }
  };

  const favoriteHandleClick = async (eventId) => {
    try {
      const result = await deleteFavorites(eventId);
      if (result?.ok) {
        setFavoriteEvents(prev => prev.filter(event => event.id !== eventId));
      }
    } catch (error) {
      console.log("Error removing favorite:", error);
    }
  };

  const getQrCodesTicket = async () => {
    try {
      setLoadingQrCodes(true);
      const qrs = await qrCodesActiveApi();
      setQrCodes(qrs);
    } catch (e) {
      console.log("error", e);
      setQrCodes([]);
    } finally {
      setLoadingQrCodes(false);
    }
  };

  const loadQrCode = async (ticketId, qrCodeUrl) => {
    try {
      const imageUrl = await fetchQrCodeImage(qrCodeUrl);
      setQrCodeImages(prev => ({
        ...prev,
        [ticketId]: imageUrl
      }));
    } catch (error) {
      console.error(`Failed to load QR code for ticket ${ticketId}:`, error);
      setQrCodeImages(prev => ({
        ...prev,
        [ticketId]: null
      }));
    }
  };

  const userFavorites = async () => { 
    try {
      setLoading(true);
      const favoritesData = await getFavorites(); 
      if (favoritesData && Array.isArray(favoritesData)) {
        setFavoriteEvents(favoritesData);
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  if (qrCodes.length > 0) {
    qrCodes.forEach((ticket) => {
      const ticketId = ticket.id; // Должен быть уникальным!
      if (ticketId && ticket.qrCodeUrl && !qrCodeImages[ticketId]) {
        loadQrCode(ticketId, ticket.qrCodeUrl);
      }
    });
  }
}, [qrCodes, qrCodeImages]); // ← важно!

  useEffect(() => {
    return () => {
      Object.values(qrCodeImages).forEach(url => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);

  useEffect(() => {
    userFavorites();
    getInfo();
    getQrCodesTicket();
  }, []);

  return (
    <div className={styles.profileContainer}>
      <p className={styles.logo}>TUSA.BY</p>
      <div className={styles.profileCard}>
        <div className={styles.avatar}></div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{user.name}</p>
          <p className={styles.userEmail}>{user.email}</p>
        </div>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tabButton} ${activeTab === "favorites" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          Избранные мероприятия
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === "tickets" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("tickets")}
        >
          Мои билеты ({qrCodes.length})
        </button>
      </div>

      {activeTab === "favorites" && (
        <div className={styles.cardsContainer}>
          {loading ? (
            <p>Загрузка избранных мероприятий...</p>
          ) : favoriteEvents.length > 0 ? (
            favoriteEvents.map((event) => (
              <div key={event.id} className={styles.eventCard}>
                <img
                  src={event.bannerImageUrls?.thumbnail || event.imageUrl || "https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843"}
                  alt={event.title}
                  className={styles.cardImg}
                />
                <div className={styles.eventInfo}>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <button
                    onClick={() => favoriteHandleClick(event.id)}
                    className={styles.removeFavoriteBtn}
                  >
                    Удалить из избранного
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noFavorites}>
              <p>У вас пока нет избранных мероприятий</p>
              <div className={styles.placeholderImages}>
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "tickets" && (
        <div className={styles.ticketsContainer}>
          {loadingQrCodes ? (
            <p>Загрузка билетов...</p>
          ) : Array.isArray(qrCodes) && qrCodes.length > 0 ? (
            qrCodes.map((ticket, index) => {
              const ticketId = ticket.id;
              const qrImageUrl = qrCodeImages[ticketId];
              
              return (
                <div key={ticketId} className={styles.ticketCard}>
                  <div className={styles.ticketInfo}>
                    <h3>Билет #{index + 1}</h3>
                    {ticket.eventTitle && <p>Мероприятие: {ticket.eventTitle}</p>}
                    {ticket.eventDate && <p>Дата: {new Date(ticket.eventDate).toLocaleDateString()}</p>}
                    {ticket.purchaseDate && <p>Куплен: {new Date(ticket.purchaseDate).toLocaleDateString()}</p>}
                    {ticket.status && <p>Статус: {ticket.status}</p>}
                  </div>
                  <div className={styles.qrCodeContainer}>
                    {qrImageUrl ? (
                      <img 
                        src={qrImageUrl} 
                        alt="QR Code" 
                        
                      />
                    ) : ticket.qrCodeUrl ? (
                      <div className={styles.qrCodePlaceholder}>
                        Загрузка QR-кода...
                      </div>
                    ) : (
                      <div className={styles.qrCodePlaceholder}>
                        QR-код недоступен
                      </div>
                    )}
                    <p className={styles.qrCodeHint}>Покажите этот QR-код на входе</p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className={styles.noTickets}>
              <p>У вас пока нет активных билетов</p>
              <div className={styles.placeholderImages}>
                <img src="https://quicktickets.ru/files/o/dobryanka-dks-ladugina/e/181/photo.jpg?1753860843" alt="туса" className={styles.cardImg} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserProfile;