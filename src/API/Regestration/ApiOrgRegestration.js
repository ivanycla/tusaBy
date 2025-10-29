export const ApiOrgRegistration = async (formData, document) => {
  console.log("Отправляем:", formData, document);
    
  try {
    const form = new FormData();
  

    form.append("organizerData", JSON.stringify(formData));
    form.append("document", document);
    console.log('FormData contents:');

    const response = await fetch("http://localhost:9090/api/auth/register/organizer", {
      method: "POST",
      body: form,
    });

    const responseData = await response.text(); 
    
    if (!response.ok) {
      
      try {
        const errorJson = JSON.parse(responseData);
        throw new Error(errorJson.message || `Ошибка: ${response.status}`);
      } catch {
        throw new Error(responseData || `Ошибка: ${response.status}`);
      }
    }

    
    return JSON.parse(responseData);
  } catch (e) {
    console.log("error", e);
    throw e; 
  }
};