const getUserDataApi = async() =>{
    try{
        const response = await fetch (`${"http://localhost:3000"}/UserData`,
            {
                method: "GET",
            }
            );
            if (response.ok){
                const decoded =await response.json();
                return decoded;
            }

    }
    catch (error){
        console.log(error);

    }

}
export{getUserDataApi}