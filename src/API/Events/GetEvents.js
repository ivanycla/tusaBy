export const getAllEvents = async () =>{
    try{
        const response = await fetch ("http://localhost:9090/api/events",{
            method:"GET",
            headers: {
                "Content-Type": "application/json",
            }

        })
        if (!response.ok){
            throw new Error(`respsonse status ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    catch (e){
        console.log("error",e );
    }
}