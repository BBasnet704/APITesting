import test, { expect } from '@playwright/test';
import {invalidId,invalidCharacter} from '../utilities/apiHelpers';


test.describe("Booking negative API test",() => {

    test("Invalid Booking ID",async({request}) => {    


        //Invalid Booking ID
        const invalidIdResponse=await invalidId(request,987645);
        console.log("Invalid Booking ID Response:", invalidIdResponse);
        await expect(invalidIdResponse.status()).toBe(404); // Assuming the API returns a 404 status for invalid IDs

        //Invalid Character
        const invalidCharacterResponse=await invalidCharacter(request);
        console.log("Invalid Character Response:", invalidCharacterResponse);
        await expect(invalidCharacterResponse.status()).toBe(400); // Assuming the API returns a 400 status for invalid characters
    });
})