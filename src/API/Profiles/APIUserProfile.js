export const ApiUserProfile = async (token) => {
  try {
    const response = await fetch("http://localhost:9090/api/users/me/profile", {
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
  } catch (error) {
    console.error("Error fetching profile:", error);
    return null;
  }
};
export const APIUserEvents = async () =>{
    
}