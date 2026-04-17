import {APIRequestContext} from '@playwright/test';
import PostData from '../test-data/Post-data.json';
import PutData from '../test-data/Put-data.json';
import PatchData from '../test-data/Patch-data.json';




export async function createBooking(request: APIRequestContext) {
        const response=await request.post('/booking',{
            headers:{
                'Content-Type':'application/json'
            },
            data:PostData});
        return await response.json();    
}

export async function retrieveBooking(request: APIRequestContext,bookingId:number) {
    const response=await request.get(`/booking/${bookingId}`);
    return await response.json();
}  

export async function updateFullBooking(request: APIRequestContext,bookingId:number,token:string) {

    const response=await request.put(`/booking/${bookingId}`,{headers:{
        'Content-Type':'application/json',
        'Cookie':`token=${token}`
    },
data:PutData});
return await response.json();       
}

export async function partialUpdateBooking(request:APIRequestContext,bookingId:number,token:string) {

    const response=await request.patch(`/booking/${bookingId}`,{headers:{
        'Content-Type':'application/json',
        'Cookie':`token=${token}`   
    },
data:PatchData
});
       return await response.json();
}

export async function deleteBooking(request:APIRequestContext,bookingId:number,token:string) {

    const response=await request.delete(`/booking/${bookingId}`,{headers:{
        'Content-Type':'application/json',
        'Cookie':`token=${token}`   
    }});
       return response.status();
}

export async function invalidId(request:APIRequestContext,bookingid:number) 
{
    const response=await request.get(`/booking/${bookingid}`);
    return response;
}
    
export async function invalidCharacter(request:APIRequestContext)
{
    const invalidBody = '{ "firstname": "Barsha", "totalprice": @#$% }';
    const response=await request.post('/booking',{headers:{'Content-Type': 'application/json'},
        data:invalidBody});
    return response;
}