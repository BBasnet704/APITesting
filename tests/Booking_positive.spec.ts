import {test,request, expect} from '@playwright/test';
import {APIRequestContext} from '@playwright/test'; 
import {getToken} from '../utilities/authHelper';   
import {createBooking,retrieveBooking,updateFullBooking,partialUpdateBooking,deleteBooking} from '../utilities/apiHelpers';


test.describe("Booking positive API test",() => {
 
    test("Full CRUD Flow",async({request}) => {
 
        //Create Booking
        const createResponse=await createBooking(request);
        console.log("Create Booking:", createResponse);
        //booking id exists in the response
        await expect(createResponse.bookingid).toBeTruthy(); 
        const bookingId=createResponse.bookingid;

        //Read Booking
        const readResponse=await retrieveBooking(request , bookingId);
        console.log("Read Booking:", readResponse);
        await expect(readResponse.firstname).toBe(createResponse.booking.firstname);
        await expect(readResponse.lastname).toBe(createResponse.booking.lastname);


        //Generate Token
        const tokenResponse=await getToken(request);
        console.log("Generated Token:", tokenResponse);

        //token exists in the response
        await expect(tokenResponse).toBeTruthy();

        //Update full booking
        const updateFullResponse=await updateFullBooking(request,bookingId,tokenResponse);
        console.log("Update Full Booking:", updateFullResponse);

        //Partial Update booking
        const partialUpdateResponse=await partialUpdateBooking(request,bookingId,tokenResponse);
        console.log("Partial Update Booking:", partialUpdateResponse);

        //Delete booking
        const deleteResponse=await deleteBooking(request,bookingId,tokenResponse);
        console.log("Delete Booking Status:", deleteResponse);  
        await expect(deleteResponse).toBe(201);
    });
});