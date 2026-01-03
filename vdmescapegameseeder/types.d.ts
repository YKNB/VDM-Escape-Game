import {Currency} from "@faker-js/faker";

declare type Pricing = {
    id: number; // id of the pricing, between 1 and 3
    price: number; // price paid by the player
    vat: number; // number of players
    date_Start: string; // date start of the pricing
    date_End: string; // date end of the pricing
}

// Add
declare interface StudentReservation {
    user: {
        phoneNumber: string; // phone number of the user
    }
}

declare type VDMReservation = StudentReservation & {
    
    booking:{
        date: string; // date of the booking
        duration: number; // time of the booking
        nb_players: number; // number of participants
        id_player: number; // id of the player
        id_employee: number; // id of the employee
        id_room: number; // id of the room
        status: string; // status of the booking
        id_promotion: number; // id of the promotion
    }
    
    room:{
        name: string; // name of the room
        description: string; //
        capacity: number; // capacity of the room
        duration: number; // duration of the room
        difficulty: string; // difficulty of the room
        availability: boolean; // availability of the room
        id_theme: number; // id of the theme
        id_schedule: number; // id of the schedule
        id_promotion: number; // id of the promotion
       
    }
    
    schedule:{
        id_employee: number; // id of the employee
        day: string; // day of the week
        time: number; // end time
    }
    
    feedback:{
        id_booking: number; // id of the booking
        id_player: number; // id of the player
        rating: number; // rating of the user
        comment: string; // comment of the user
        date: string // date of the feedback

    }
    
    statistics:{
        date: string; // date of the statistics
        nbBooking: number; // number of bookings
        revenue: number; // revenue of the statistics
        occupancyRate: number; // occupancy rate of the statistics
        averageGroupSize: number; // average group size of the statistics
        popularThemes: string; // popular themes of the statistics
        id_establishment: number; // id of the establishment
    }

    room_statistics:{
        id_room: number; //id of the room
        nbrPlayers: number; // number of players
        id_booking: number; // id of the booking
    }

    promotion:{
        id_room: number; // id of the room
        name: string; // name of the promotion
        id_promotion_code: number; // id of the promotion code
        promotion_price?: Array<Pricing>;
    }

    promotion_code:{
        code: string; // code of the promotion
        description: string; // description of the promotion code
        discountRate: number; // discount rate of the promotion code
        start_date: string; // start date of the promotion code
        end_date: string; // end date of the promotion code
    }

    player:{
        lastName: string; // first name of the player
        firstName: string; // last name of the player
        email: string; // email of the player
        gender: string; // gender of the player 
        address: string; // address of the player
        inscriptionDate: string; // inscription date of the player
        fidelity: number; // fidelity points of the player
    }

    room_pricing: {
        id_room: number; // id of the room
        price: Array<Pricing>; // price of the room
        date_Start: string; // date start of the pricing
        date_End: string; // date end of the pricing
    }


    theme:{
        name: string; // name of the theme
        description: string; // description 
    
    }
    establishment:{
        id: number; // id of establishment 
        name: string; // name of the establishment
        address: string; // address of the establishment
        openHour: time; // city of the establishment
        closeHour: time; // zip code of the establishment
       }
    employee:{
        lastName: string; 
        firstName: string; // first name of the employee
        email: string; // email of the employee
        gender: string;
        role: string;
        telephone: string; // role of the employee
        id_establishment: number; // id of the establishment
    
    }       

    user: {
        phoneNumber: string; // phone number of the user
        firstName: string; // first name of the user
        lastName: string; // last name of the user
        email: string; // email of the user
        gender: string; // gender of the user
        address: {
            street: string; // street address
            zipCode: string; // zip code
            city: string; // city name
            country: string; // country code
        },
        role: string; // role of the user
    }

    game: {
        id: number; // id of the game, between 1 and 10
        room_id: number; // name of the room, between 1 and 5
        establishment_id: number; // id of the establishment, between 1 and 25
    },
    pricing: Array<Pricing>,
    payment: {
        id: number; // id of the payment
        amount: number; // amount paid by the player
        type: string; // type of payment
        currency: Currency['code']; // currency used
    },
    date: string;
    duration: number; // duration of the game in minutes
    nbPlayers: number; // number of players
    voucher: string; // voucher code
}
