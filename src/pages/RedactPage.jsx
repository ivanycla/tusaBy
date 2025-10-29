import React, { useState } from "react";
import { updateImg, updateProfile } from "../API/Profiles/APIOrgProfile";

const RedactPage = () => {
    const [inputName, setInputName] = useState("");
    const [inputDescription, setInputDescription] = useState("");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            // Создаем объект только с заполненными полями
            const profileData = {};
            if (inputName.trim()) profileData.name = inputName.trim();
            if (inputDescription.trim()) profileData.description = inputDescription.trim();

            let success = true;
            
            // Обновляем профиль только если есть данные
            if (Object.keys(profileData).length > 0) {
                await updateProfile(profileData);
            }
            
            // Обновляем изображение только если файл выбран
            if (file) {
                await updateImg(file);
            }

            alert("Обновление успешно");
            // Сброс формы
            setInputName("");
            setInputDescription("");
            setFile(null);
            
        } catch (e) {
            console.log("error", e);
            alert("Ошибка при обновлении: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={onSubmit}>
                <input 
                    type="text"
                    onChange={(e) => setInputName(e.target.value)}
                    value={inputName}
                    placeholder="Введите новое имя"
                />
                <input 
                    type="text" 
                    onChange={(e) => setInputDescription(e.target.value)} 
                    value={inputDescription}
                    placeholder="Добавьте описание"
                />
                <input 
                    type="file"
                    onChange={handleFileChange}
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Обновление..." : "Обновить"}
                </button>
            </form>
        </div>
    );
};

export default RedactPage;