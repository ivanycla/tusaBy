import React, { useEffect, useState } from "react"; 
import styles from "../pageStyle/Mainstyles.module.css";
import MapComponent from "../Comp/Map/Map";
import { Link } from "react-router-dom";
import { getAllEvents } from "../API/Events/GetEvents";
import { addFavorites, deleteFavorites, getFavorites } from "../API/Favorites/FavoriteApi";
import { buyTickets } from "../API/Payment/PaymentApi";

const UserPage = () => {
  const [events, setEvents] = useState([]);
  const [favoriteEvents, setFavoriteEvents] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getEvents = async () => {
    try {
      setLoading(true);
      const eventsData = await getAllEvents();
      setEvents(eventsData);
      
      
      await fetchInitialFavorites();
    } catch (e) {
      console.log("Error getting events:", e);
      setError("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const fetchInitialFavorites = async () => {
    try {
      const favoritesData = await getFavorites();
      
     
      const favoriteIds = new Set();
      
      if (Array.isArray(favoritesData)) {
        favoritesData.forEach(favorite => {
          

          if (favorite && typeof favorite === 'object') {
            if (favorite.event && favorite.event.id) {
              favoriteIds.add(favorite.event.id);
            } else if (favorite.id) {
              favoriteIds.add(favorite.id);
            }
          } else if (typeof favorite === 'number' || typeof favorite === 'string') {
            favoriteIds.add(favorite);
          }
        });
      }
      
      setFavoriteEvents(favoriteIds);
    } catch (error) {
      console.log("Error fetching favorites:", error);
     
    }
  };

  const favoriteHandleClick = async (eventId) => {
    const isCurrentlyFavorite = favoriteEvents.has(eventId);
    
    try {
      let result;
      if (isCurrentlyFavorite) {
        
        result = await deleteFavorites(eventId);
        if (result?.ok) {
          setFavoriteEvents(prev => {
            const newFavorites = new Set(prev);
            newFavorites.delete(eventId);
            return newFavorites;
          });
        } else {
          throw new Error(result?.error || "Failed to remove favorite");
        }
      } else {
        // Add to favorites
        result = await addFavorites(eventId);
        if (result?.ok) {
          setFavoriteEvents(prev => new Set(prev).add(eventId));
        } else {
          throw new Error(result?.error || "Failed to add favorite");
        }
      }
    } catch (error) {
      console.log("Error updating favorite:", error);
      if (error.message.includes("Authentication failed")) {
        setError("Please login again");
        
        // navigate('/login');
      }
    }
  };

  useEffect(() => {
    getEvents();
  }, []);

  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login to access favorites");
    }
  }, []);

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
          <Link to={`/profile`}>
            <button className={styles.enterProfileBtn}>Профиль</button>
          </Link>
        </header>

        {error && (
          <div className={styles.errorMessage}>
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        <div className={styles.mapContainer}>
          <MapComponent />
        </div>

        <div className={styles.buttonsContainer}>
          <button className={styles.filterBtns}>Фильтры</button>
          <button className={styles.filterBtns}>Сортировать</button>
        </div>

        <div className={styles.cardsContainer}>
          {loading ? (
            <p>Загрузка мероприятий...</p>
          ) : events.length === 0 ? (
            <p>Нет мероприятий</p>
          ) : (
            events.map((event) => {
              const isFavorite = favoriteEvents.has(event.id);
              
              return (
                <div key={event.id} className={styles.card}>
                  <img 
                    src={event.bannerImageUrls?.thumbnail || "https://via.placeholder.com/150"} 
                    alt={event.title || "event"} 
                  />
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <button
                    onClick={() => favoriteHandleClick(event.id)}
                    className={isFavorite ? styles.favoriteActive : styles.favoriteInactive}
                    disabled={!localStorage.getItem("token")}
                  >
                    {isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
                  </button>
                  <button
                  onClick={()=>buyTickets(event.id)}
                  >купить билет</button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default UserPage;