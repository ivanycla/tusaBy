export const updateProfile = async (newData) => {
  try {
    const token = localStorage.getItem('orgToken');
    
    const response = await fetch("http://localhost:9090/api/users/me/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(newData),
    });

    if (!response.ok) {
      // Получаем текст ошибки от сервера
      const errorText = await response.text();
      throw new Error(`Ошибка обновления профиля: ${response.status} - ${errorText}`);
    }

    // Проверяем, есть ли тело ответа
    const contentLength = response.headers.get('content-length');
    const contentType = response.headers.get('content-type');
    
    // Если ответ пустой или не JSON, возвращаем null
    if (contentLength === '0' || !contentType || !contentType.includes('application/json')) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Ошибка при обновлении профиля:", error);
    throw error;
  }
};

export const updateImg = async (file) => {
  const form = new FormData();
  form.append("image", file); 

  try {
    const token = localStorage.getItem('orgToken');
    
    const response = await fetch("http://localhost:9090/api/organizers/me/profile/image", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
      body: form
    });

    if (!response.ok) {
      // Получаем текст ошибки от сервера
      const errorText = await response.text();
      throw new Error(`Ошибка загрузки изображения: ${response.status} - ${errorText}`);
    }

    // Проверяем, есть ли тело ответа
    const contentLength = response.headers.get('content-length');
    const contentType = response.headers.get('content-type');
    
    // Если ответ пустой или не JSON, возвращаем null
    if (contentLength === '0' || !contentType || !contentType.includes('application/json')) {
      return { success: true }; // Возвращаем объект успеха
    }

    return await response.json();
  } catch (e) {
    console.error("Ошибка при загрузке аватарки:", e);
    throw e;
  }
};