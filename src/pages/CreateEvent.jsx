import React, { useState } from "react";
import { CreateEvent } from "../API/Events/CreateEvent";

const CreateEventPage = () => { 
    const [inputData, setInputData] = useState({
        name: "",
        description: "",
        eventDateTime: "",
        price: "",
        ageLimit: "",
        location: ""
    });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isGeocoding, setIsGeocoding] = useState(false);
    const [geocodeError, setGeocodeError] = useState('');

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

    
    const geocodeAddress = async (address) => {
        try {
            const response = await fetch(
                `https://geocode-maps.yandex.ru/1.x/?apikey=${process.env.REACT_APP_YANDEX_MAPS_API_KEY}&format=json&geocode=${encodeURIComponent(address)}`
            );
            
            const data = await response.json();
            const feature = data.response.GeoObjectCollection.featureMember[0]?.GeoObject;
            
            if(!feature) return null;

            const [lng, lat] = feature.Point.pos.split(' ').map(Number);
            const foundAddress = feature.metaDataProperty.GeocoderMetaData.text;
            
            return { 
                lat, 
                lng,
                address: foundAddress
            };
        } catch (error) {
            console.error('Geocoding error:', error);
            return null;
        }
    };

   
    const parseAddress = (fullAddress) => {
       
        const parts = fullAddress.split(',');
        if (parts.length >= 2) {
            return {
                city: parts[0].trim(),
                address: parts.slice(1).join(',').trim()
            };
        } else {
            
            return {
                city: "", 
                address: fullAddress.trim()
            };
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setGeocodeError("");
        
        try {
          
            const { city, address } = parseAddress(inputData.location);
            
            setIsGeocoding(true);
            let coords = null;
            
            if (inputData.location.trim()) {
                const fullAddress = inputData.location;
                coords = await geocodeAddress(fullAddress);
                
                if(!coords) {
                    setGeocodeError('Не удалось определить координаты по указанному адресу. Используются координаты по умолчанию.');
                    
                    coords = {
                        lat: 53.902334,
                        lng: 27.561879
                    };
                }
            } else {
               
                coords = {
                    lat: 53.902334,
                    lng: 27.561879
                };
            }
            setIsGeocoding(false);

            
            const eventData = {
                title: inputData.name,
                description: inputData.description,
                eventDateTime: inputData.eventDateTime,
                price: parseFloat(inputData.price),
                ageLimit: parseInt(inputData.ageLimit),
                location: {
                    city: city || "Минск", 
                    address: address || inputData.location,
                    latitude: coords.lat,
                    longitude: coords.lng
                }
            };

            console.log("Отправляемые данные:", eventData);

            const response = await CreateEvent(eventData, file);
            console.log("Событие создано:", response);
            alert("Событие успешно создано!");
            
           
            setInputData({
                name: "",
                description: "",
                eventDateTime: "",
                price: "",
                ageLimit: "",
                location: ""
            });
            setFile(null);
            
        } catch (error) {
            console.error("Ошибка при создании события:", error);
            setError(error.message || "Произошла ошибка при создании события");
        } finally {
            setLoading(false);
            setIsGeocoding(false);
        }
    };

    return (
        <div>
            <h2>Создание события</h2>
            {error && (
                <div style={{ color: 'red', marginBottom: '10px' }}>
                    Ошибка: {error}
                </div>
            )}
            {geocodeError && (
                <div style={{ color: 'orange', marginBottom: '10px' }}>
                    ⚠️ {geocodeError}
                </div>
            )}
            <form onSubmit={onSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="text" 
                        name="name" 
                        onChange={handleInputChange}
                        value={inputData.name}
                        placeholder="Введите название"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="text" 
                        name="description"
                        onChange={handleInputChange}
                        value={inputData.description}
                        placeholder="Описание"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="text" 
                        name="eventDateTime"  
                        onChange={handleInputChange}
                        value={inputData.eventDateTime}
                        placeholder="Дата в формате 2026-05-20T22:00:00"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="number" 
                        name="price" 
                        onChange={handleInputChange}
                        value={inputData.price}
                        placeholder="Цена"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="number" 
                        name="ageLimit"  
                        onChange={handleInputChange}
                        value={inputData.ageLimit}
                        placeholder="Возрастное ограничение"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="text" 
                        name="location"  
                        onChange={handleInputChange}
                        value={inputData.location}
                        placeholder="Адрес: Минск, улица Октябрьская 16"
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                    <small style={{ color: '#666' }}>Формат: Город, улица дом</small>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input 
                        type="file" 
                        onChange={handleFileChange}
                        accept="image/*" 
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={loading || isGeocoding}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: (loading || isGeocoding) ? '#ccc' : '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: (loading || isGeocoding) ? 'not-allowed' : 'pointer'
                    }}
                >
                    {isGeocoding ? "Определение координат..." : 
                     loading ? "Создание..." : "Создать событие"}
                </button>
                {(loading || isGeocoding) && (
                    <div style={{ marginTop: '10px', color: '#666' }}>
                        {isGeocoding ? "Определяем координаты по адресу..." : "Создаем событие..."}
                    </div>
                )}
            </form>
        </div>
    );
}

export default CreateEventPage;