import {Currency, fa, faker} from '@faker-js/faker';
import {Pricing, VDMReservation} from "../types";

export function generateRandomReservation(): VDMReservation {

    const nbPlayers: number = faker.number.int({ min: 1, max: 10 });
    const pricing: Pricing[] = [];
    for (let i: number = 0; i < nbPlayers; i++) {
        pricing.push({
            id: faker.number.int({ min: 1, max: 3 }),
            price: faker.number.int({ min: 10, max: 100 }),
            vat: faker.number.int({ min: 10, max: 100 }),
            date_Start: faker.date.recent().toISOString(),
            date_End: faker.date.future().toISOString(),
        });
    }
    const totalPrice: number = pricing.reduce((acc: number, cur: Pricing) => acc + cur.price, 0);

    return {
        
        booking:{
            date: faker.date.recent().toISOString(),
            duration: faker.number.int({ min: 10, max: 100 }),
            nb_players: faker.number.int({ min: 1, max: 5 }),
            id_player: faker.number.int({ min: 1, max: 5 }),
            id_employee: faker.number.int({ min: 1, max: 5 }),
            id_room: faker.number.int({ min: 1, max: 5 }),
            status: faker.lorem.word(),
            id_promotion: faker.number.int({ min: 1, max: 100 }),
        },
        
        room:{
            name: faker.lorem.word(5),
            description: faker.lorem.sentence(10),
            capacity: faker.number.int({ min: 1, max: 10 }),
            duration: faker.number.int({ min: 10, max: 100 }),
            difficulty: faker.lorem.word(),
            availability: faker.datatype.boolean(),
            id_theme: faker.number.int({ min: 1, max: 10 }),
            id_schedule: faker.number.int({ min: 1, max: 10 }),
            id_promotion: faker.number.int({ min: 1, max: 10 }),
                
        },
        

        schedule:{
            id_employee: faker.number.int({ min: 1, max: 10 }),
            day: faker.date.recent().getDay().toString(),
            time:faker.number.int({ min: 10, max: 100 }),
        },
        
        feedback:{
            id_booking: faker.number.int({ min: 1, max: 100 }),
            id_player: faker.number.int({ min: 1, max: 100 }),
            rating: faker.number.int({ min: 1, max: 5 }),
            comment: faker.lorem.paragraph(),
            date: faker.date.recent().toISOString().slice(0, 19).replace('T', ' '),
        },

        statistics:{
            date: faker.date.recent().toISOString(),
            nbBooking: faker.number.int({ min: 1, max: 100 }),
            revenue: faker.number.int({ min: 10, max: 100 }),
            occupancyRate : faker.number.int({ min: 1, max: 100 }),
            averageGroupSize: faker.number.int({ min: 1, max: 100 }),
            popularThemes: faker.lorem.word(5),
            id_establishment: faker.number.int({ min: 1, max: 100 }),
        },  

        room_statistics:{
            id_room: faker.number.int({ min: 1, max: 10 }),
            nbrPlayers: faker.number.int({ min: 1, max: 10 }),
            id_booking: faker.number.int({ min: 1, max: 100 }),
        },
        
        theme:{
            name: faker.lorem.word(5),
            description: faker.lorem.sentence(10),
        },
        establishment: {
            id: faker.number.int({ min: 1, max: 1 }),
            name: faker.company.name(),
            address: faker.location.streetAddress(),
            openHour: faker.number.int({ min: 6, max: 10 }) + ':00:00',
            closeHour: faker.number.int({ min: 16, max: 18 }) + ':00:00',
        },
        employee:{
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            gender: faker.person.gender(),
            email: faker.internet.email(),
            telephone: faker.phone.number(),
            role: faker.person.jobType(),
            id_establishment : faker.number.int({ min: 1, max: 1 }),
        },
    
        player:{
            lastName: faker.person.lastName(),
            firstName: faker.person.firstName(),
            email: faker.internet.email(),
            gender: faker.person.gender(),
            address: faker.location.streetAddress(),
            inscriptionDate: faker.date.recent().toISOString().slice(0, 19).replace('T', ' '),
            fidelity: faker.number.int({ min: 1, max: 100 }),
        },        
       
        promotion:{
            id_room : faker.number.int({ min: 1, max: 10 }),
            name: faker.lorem.word(5),
            id_promotion_code: faker.number.int({ min: 1, max: 100 }),
            promotion_price : pricing,

        },

        promotion_code: {
            code: faker.lorem.word(5),
            description: faker.lorem.sentence(10),
            discountRate: faker.number.int({ min: 1, max: 100 }),
            start_date: faker.date.recent().toISOString().slice(0, 19).replace('T', ' '),
            end_date: faker.date.future().toISOString().slice(0, 19).replace('T', ' '),

        },


        room_pricing:{
            id_room: faker.number.int({ min: 1, max: 10 }),
            price: pricing,
            date_Start: faker.date.recent().toISOString(),
            date_End: faker.date.future().toISOString(),
        },
       
        user: {
            phoneNumber: faker.phone.number(),
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            gender: faker.person.gender(),
            address: {
                street: faker.location.streetAddress(),
                zipCode: faker.location.zipCode(),
                city: faker.location.city(),
                country: faker.location.country()
            },
            role: faker.helpers.arrayElement(['admin', 'user', 'employee','instructor','trainer' ])
        },
        game: {
            id: faker.number.int({ min: 1, max: 10 }),
            room_id: faker.number.int({ min: 1, max: 5 }),
            establishment_id: faker.number.int({ min: 1, max: 25 })
        },
        pricing: pricing,
        payment: {
            id: faker.number.int({ min: 1, max: 3 }),
            amount: totalPrice,
            currency: faker.finance.currency().code,
            type: faker.finance.transactionType()
        },
        date: faker.date.recent().toISOString(),
        duration: faker.number.int({ min: 10, max: 100 }),
        nbPlayers: faker.number.int({ min: 1, max: 10 }),
        voucher: faker.lorem.word()
    }
}
