import { APIRequestContext } from "@playwright/test";
import tokenData from '../test-data/Token-Data.json';   

export async function getToken(request:APIRequestContext){

    const response=await request.post('/auth',{data:tokenData});
    const responseBody=await response.json();
    console.log("Token Response:", responseBody);
    return responseBody.token;  
        
}


  
