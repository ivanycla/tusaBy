export const buyTickets = async (eventId) => {
    const token = localStorage.getItem("token");
    try {
        const response = await fetch("http://localhost:9090/api/checkout", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ eventId }) 
        });

        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data; 
    } catch (error) {
        console.log("Ошибка при покупке билета:", error);
    }
};






export const qrCodesActiveApi = async () => {
    const token = localStorage.getItem("token");
    try {
        const response = await fetch("http://localhost:9090/api/users/me/tickets/active", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
                // Content-Type убран для GET запроса
            }
        });
        
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("error", error);
        return [];
    }
};


export const fetchQrCodeImage = async (qrCodeUrl) => {
    const token = localStorage.getItem("token");
    try {
        const response = await fetch(`http://localhost:9090${qrCodeUrl}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
                
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to load QR code: ${response.status}`);
        }

        const imageBlob = await response.blob();
        return URL.createObjectURL(imageBlob);
    } catch (error) {
        console.error("Error fetching QR code image:", error);
        throw error;
    }
};