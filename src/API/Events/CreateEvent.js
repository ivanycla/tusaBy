export const CreateEvent = async (formData, document) => {
    console.log("Отправляем данные:", formData, document);
    
    try {
        const token = localStorage.getItem('orgToken');
        if (!token) {
            throw new Error('Токен авторизации отсутствует');
        }

        const form = new FormData();

        
        const eventData = {
            ...formData,
            price: formData.price ? parseFloat(formData.price) : 0,
            ageLimit: formData.ageLimit ? parseInt(formData.ageLimit) : 0
        };

        form.append("eventData", JSON.stringify(eventData));
        
        if (document) {
            form.append("banner", document);
        }

        
        for (let [key, value] of form.entries()) {
            console.log(key, value);
        }

        const response = await fetch("http://localhost:9090/api/events", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                
            },
            body: form,
        });

        const responseText = await response.text();
        console.log("Ответ сервера:", responseText);

        if (!response.ok) {
            try {
                const errorJson = JSON.parse(responseText);
                throw new Error(errorJson.message || `Ошибка: ${response.status}`);
            } catch {
                throw new Error(responseText || `Ошибка: ${response.status}`);
            }
        }

        
        if (responseText) {
            return JSON.parse(responseText);
        } else {
            return { success: true, status: response.status };
        }
    } catch (e) {
        console.error("Ошибка при создании события:", e);
        throw e;
    }
};