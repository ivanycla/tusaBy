export const addFavorites = async (eventId) => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.error("No token found");
        return { ok: false, error: "No authentication token" };
    }

    try {
        const response = await fetch(`http://localhost:9090/api/users/me/favorites/${eventId}`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            console.log("Error status:", response.status);
            if (response.status === 403) {
                throw new Error("Authentication failed - please login again");
            }
            throw new Error(`Server error: ${response.status}`);
        }

       
        const contentLength = response.headers.get('content-length');
        if (contentLength === '0' || !response.body) {
            return { ok: true };
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const data = await response.json();
            return { ok: true, data };
        } else {
            return { ok: true };
        }
    } catch (error) {
        console.log("Error adding favorite:", error);
        return { ok: false, error: error.message };
    }
}

export const deleteFavorites = async (eventId) => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.error("No token found");
        return { ok: false, error: "No authentication token" };
    }

    try {
        const response = await fetch(`http://localhost:9090/api/users/me/favorites/${eventId}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        });

        if (!response.ok) {
            console.log("Error status:", response.status);
            if (response.status === 403) {
                throw new Error("Authentication failed - please login again");
            }
            throw new Error(`Server error: ${response.status}`);
        }

        
        const contentLength = response.headers.get('content-length');
        if (contentLength === '0' || !response.body) {
            return { ok: true };
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            const data = await response.json();
            return { ok: true, data };
        } else {
            return { ok: true };
        }
    } catch (error) {
        console.log("Error deleting favorite:", error);
        return { ok: false, error: error.message };
    }
}

export const getFavorites = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.error("No token found");
        return [];
    }

    try {
        const response = await fetch(`http://localhost:9090/api/users/me/favorites/`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        });

        if (!response.ok) {
            console.log("Error status:", response.status);
            if (response.status === 403) {
                throw new Error("Authentication failed - please login again");
            }
            throw new Error(`Server error: ${response.status}`);
        }

        
        
        const contentLength = response.headers.get('content-length');
        if (contentLength === '0' || !response.body) {
            return [];
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error getting favorites:", error);
        return [];
    }
}