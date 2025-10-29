export const getEventOnPending = async (token) =>{
    try{
        const response = await fetch ("http://localhost:9090/api/admin/events/pending",{
            method:"GET",
            headers:{
                "Authorization": `Bearer ${token}`,
            }
            
        }
        
    )
    if(!response.ok){
            throw new Error("error",response.status);
        }
        const data = await response.json();
        return data;
    }
    catch(e){
        console.log("error",e)
    }
}




export const eventApprovving = async (decision,id,token) =>{
    try{
        if(decision==="approve"){
            const response = await fetch(`http://localhost:9090/api/admin/events/${id}/approve`,{
                method:"POST",
                headers:{
                    "Authorization": `Bearer ${token}`,
                }
            }
            )
             if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      return { ok: true, data };
    } else {
      // Если ответ пустой, просто возвращаем успех
      return { ok: true };
    }
        }
        if(decision==="reject"){
            const response = await fetch(`http://localhost:9090/api/admin/events/${id}/reject`,{
                method:"POST",
                headers:{
                    "Authorization": `Bearer ${token}`,
                }
            }
            )
             if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      return { ok: true, data };
    } else {
      
      return { ok: true };
    }
        }
    }
    catch(e){
        console.log("error", e)
    }
}