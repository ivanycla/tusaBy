export const getOrgs = async (token) => {
    try {
        const response = await fetch("http://localhost:9090/api/admin/organizers/pending", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });
        
        if (!response.ok) {
            throw new Error(`Response error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (e) {
        console.log("error", e);
        return []; 
    }
}

        export const acceptReject = async (decision, orgId, token) => {
  const url = decision === "accept" 
    ? `http://localhost:9090/api/admin/organizers/${orgId}/approve`
    : `http://localhost:9090/api/admin/organizers/${orgId}/reject`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }

    // Проверяем, есть ли контент для парсинга
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      return { ok: true, data };
    } else {
      // Если ответ пустой, просто возвращаем успех
      return { ok: true };
    }
  } catch (e) {
    console.log("error", e);
    return { ok: false, error: e };
  }
}