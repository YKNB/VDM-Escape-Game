import { DatabaseGenerator } from './generator/DatabaseGenerator';
import {Connection, ResultSetHeader, RowDataPacket} from "mysql2/promise";
import { VDMReservation } from "./types";


async function main(): Promise<void> {
    /**
     * ======================================
     * Number of reservations to generate and insert in the database
     * ======================================
     */
    const NB_RESERVATIONS: number = 10;

    // -- Déclaration des variables pour les dates
    const start_date = '2024-03-01';
    const end_date = '2024-03-31';

    /**
     * ======================================
     * Customise the connection options
     * ======================================
     */
    const generator: DatabaseGenerator = new DatabaseGenerator({
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'VDM_EscapeGame' // be careful, this database will be dropped and recreated
    });

    /**
     * ======================================
     * Create the schema of the database
     * ======================================
     */
    await generator.initializeDatabase(async (conn: Connection): Promise<void> => {
        /**
         * TODO: Example of query to create the schema. Needs to be adapted to your own schema.
         */

        // Create tables

        await conn.query(`CREATE TABLE IF NOT EXISTS feedback (
            id_feedback BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_booking BIGINT UNSIGNED NOT NULL,
            id_player BIGINT UNSIGNED NOT NULL,
            rating INT NOT NULL,
            comment TEXT NOT NULL,
            date DATETIME NOT NULL
            
        )`);
        await conn.query(`
            ALTER TABLE feedback
            ADD INDEX feedback_id_id_booking_player_date_index(id_booking, id_player, date);
            `);
        
        await conn.query(`
        CREATE TABLE IF NOT EXISTS room_statistics (
          id_room_statistics BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
          id_room BIGINT UNSIGNED NOT NULL,
          nbrPlayers INT NOT NULL,
          id_booking BIGINT UNSIGNED NOT NULL
        );    
        `);
        await conn.query(`
            ALTER TABLE room_statistics
            ADD INDEX room_statistics_id_room_id_booking_index(id_room, id_booking);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS statistics (
            id_statistic BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            date DATE NOT NULL,
            nbrBooking INT NOT NULL,
            revenue DOUBLE NOT NULL,
            occupancyRate DOUBLE NOT NULL,
            averageGroupSize DOUBLE NOT NULL,
            popularTheme BIGINT NOT NULL,
            id_establishment BIGINT UNSIGNED NOT NULL
        );       
        `);
        await conn.query(`
            ALTER TABLE statistics
            ADD INDEX statistics_date_id_establishment_index(date, id_establishment); 

        `);


        await conn.query(`CREATE TABLE IF NOT EXISTS theme (
            id_theme BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT NULL
        ); 
        `);
        await conn.query(`
            ALTER TABLE theme
            ADD UNIQUE theme_name_unique(name);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS employeeAvailability (
            id_employee_availability BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, 
            id_employee BIGINT UNSIGNED NOT NULL, 
            date DATE NOT NULL, 
            start_time TIME NOT NULL, 
            end_time TIME NOT NULL 
        );`);
        await conn.query(`
            ALTER TABLE employeeAvailability
            ADD INDEX employeeavailability_id_employee_date_index(id_employee, date);
        `);


        await conn.query(`CREATE TABLE IF NOT EXISTS establishment (
            id_establishment BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            openHour VARCHAR(255) NOT NULL,
            closeHour VARCHAR(255) NOT NULL
        )`);

        await conn.query(`CREATE TABLE IF NOT EXISTS employee (
            id_employee BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            lastName VARCHAR(255) NOT NULL,
            firstName VARCHAR(255) NULL,
            gender VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            telephone VARCHAR(50) NULL,
            role VARCHAR(255) NULL,
            id_establishment BIGINT UNSIGNED NOT NULL
                    
        )`);
        await conn.query(`
            ALTER TABLE employee 
            ADD UNIQUE employee_email_unique (email);
        `);
        await conn.query(`
            ALTER TABLE employee 
            ADD INDEX employee_lastName_email_firstname_index(lastName, email, firstName);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS promotion_code (
            id_promotion_code BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            code VARCHAR(255) NOT NULL,
            description TEXT NULL,
            discount_rate DOUBLE NOT NULL,
            start_date DATE NOT NULL,
            end_date DATE NOT NULL
        )`);
        await conn.query(`
            ALTER TABLE promotion_code
            ADD INDEX promotion_code_code_start_date_end_date_index(code, start_date, end_date);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS payment (
            id_payment BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_booking BIGINT UNSIGNED NOT NULL,
            amount DOUBLE NOT NULL,
            payment_method VARCHAR(255) NOT NULL,
            currency VARCHAR(255) NOT NULL,
            date DATE NOT NULL
        )`);
        await conn.query(`
            ALTER TABLE payment
            ADD INDEX payment_id_booking_date_index(id_booking, date);  
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS promotion (
            id_promotion BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_room BIGINT UNSIGNED NOT NULL,
            name VARCHAR(255) NOT NULL,
            id_promotion_code BIGINT UNSIGNED NOT NULL,
            promotion_price DOUBLE NOT NULL DEFAULT 0
        )`);
        await conn.query(`
            ALTER TABLE promotion
            ADD INDEX id_promotion_promotion_code_index(id_promotion_code);
        
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS room (
            id_room BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT NULL,
            capacity INT NOT NULL,
            duration INT NOT NULL,
            difficulty VARCHAR(255) NOT NULL,
            availability TINYINT(1) NOT NULL,
            id_theme BIGINT UNSIGNED NOT NULL,
            id_schedule BIGINT UNSIGNED NOT NULL,
            id_promotion BIGINT UNSIGNED NULL
            
        )`);
        
        await conn.query(`
            ALTER TABLE room
            ADD INDEX room_name_availability_index(name, availability);
        `);
        await conn.query(`
            ALTER TABLE room
            ADD INDEX room_name_index(name);
        `);
        await conn.query(`
            ALTER TABLE room
            ADD UNIQUE room_name_unique(name);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS booking (
            id_booking BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            date DATE NOT NULL,
            duration INT NOT NULL,
            nb_players INT NOT NULL,
            id_player BIGINT UNSIGNED NOT NULL,
            id_employee BIGINT UNSIGNED NOT NULL,
            id_room BIGINT UNSIGNED NOT NULL,
            status VARCHAR(255) NOT NULL,
            id_promotion BIGINT UNSIGNED NOT NULL
        )`);
        await conn.query(`
            ALTER TABLE booking 
            ADD INDEX booking_index(date, duration, status, id_player, id_employee, id_room, id_promotion);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS player (
            id_player BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            lastName VARCHAR(255) NOT NULL,
            firstName VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            gender VARCHAR(255)  NOT NULL,
            address VARCHAR(255) NOT NULL,
            inscriptionDate DATE NULL,
            fidelity INT NULL
        )`);
        await conn.query(`
            ALTER TABLE player
            ADD UNIQUE player_email_unique(email);

        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS schedule (
            id_schedule BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_employee BIGINT UNSIGNED NOT NULL,
            day VARCHAR(255) NOT NULL,
            time INT NOT NULL
        )`);
        await conn.query(`
            ALTER TABLE schedule
            ADD INDEX schedule_id_employee_day_time_index(id_employee, day, time);
        `);

        await conn.query(`CREATE TABLE IF NOT EXISTS room_pricing (
            id_room_pricing BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_room BIGINT UNSIGNED NOT NULL,
            price DOUBLE NOT NULL,
            date_start DATE NOT NULL,
            date_end DATE NOT NULL
        )`);
        await conn.query(`
            ALTER TABLE room_pricing
            ADD INDEX room_pricing_id_room_date_start_date_end_index(id_room, date_start, date_end);
        
        `);

        // add a foreign key constraint
              
        await conn.query(`
        ALTER TABLE booking
        ADD CONSTRAINT id_booking_employee_foreign FOREIGN KEY(id_employee) REFERENCES employee(id_employee);
        `);
        await conn.query(`
        ALTER TABLE feedback
        ADD CONSTRAINT feedback_id_booking_foreign FOREIGN KEY(id_booking) REFERENCES booking(id_booking);
        `);
        await conn.query(`
        ALTER TABLE statistics
        ADD CONSTRAINT statistics_id_establishment_foreign FOREIGN KEY(id_establishment) REFERENCES establishment(id_establishment);
        `);
        await conn.query(`
        ALTER TABLE promotion ADD CONSTRAINT id_promotion_room_foreign FOREIGN KEY(id_room) REFERENCES room(id_room)
        `);
        await conn.query(`
        ALTER TABLE payment
        ADD CONSTRAINT payment_id_booking_foreign FOREIGN KEY(id_booking) REFERENCES booking(id_booking);

        `);
        await conn.query(`
        ALTER TABLE room
        ADD CONSTRAINT room_id_schedule_foreign FOREIGN KEY(id_schedule) REFERENCES schedule(id_schedule);
        `);
        await conn.query(`
        ALTER TABLE employee
        ADD CONSTRAINT employee_id_establishment_foreign FOREIGN KEY(id_establishment) REFERENCES establishment(id_establishment);
        `);
        await conn.query(`
        ALTER TABLE promotion
        ADD CONSTRAINT id_promotion_promotion_code_foreign FOREIGN KEY(id_promotion_code) REFERENCES promotion_code(id_promotion_code);
        `);
        await conn.query(`
        ALTER TABLE booking
        ADD CONSTRAINT id_booking_room_foreign FOREIGN KEY(id_room) REFERENCES room(id_room);
        `);
        await conn.query(`
        ALTER TABLE feedback
        ADD CONSTRAINT feedback_id_player_foreign FOREIGN KEY(id_player) REFERENCES player(id_player);
        `);
        await conn.query(`
        ALTER TABLE room
        ADD CONSTRAINT room_id_theme_foreign FOREIGN KEY(id_theme) REFERENCES theme(id_theme);
        `);
        await conn.query(`
        ALTER TABLE room_statistics
        ADD CONSTRAINT room_statistics_id_booking_foreign FOREIGN KEY(id_booking) REFERENCES booking(id_booking);
        `);
        await conn.query(`
        ALTER TABLE booking
        ADD CONSTRAINT id_booking_promotion_foreign FOREIGN KEY(id_promotion) REFERENCES promotion(id_promotion);
        `);
        await conn.query(`
        ALTER TABLE schedule
        ADD CONSTRAINT schedule_id_employee_foreign FOREIGN KEY(id_employee) REFERENCES employee(id_employee);
        `);
        await conn.query(`
        ALTER TABLE booking
        ADD CONSTRAINT id_booking_player_foreign FOREIGN KEY(id_player) REFERENCES player(id_player);
        `);
        await conn.query(`
        ALTER TABLE room_pricing
        ADD CONSTRAINT room_pricing_id_room_foreign FOREIGN KEY(id_room) REFERENCES room(id_room);
        `);
        await conn.query(`
        ALTER TABLE employeeAvailability
        ADD CONSTRAINT employeeavailability_id_employee_foreign FOREIGN KEY(id_employee) REFERENCES employee(id_employee);
        `);

    });

    /**
     * ======================================
     * Populate the database with random reservations
     * ======================================
     */
    // await generator.seedReservations(async (reservation: VDMReservation, conn: Connection): Promise<void> => {
    //     /**
    //      * TODO: Example of query to insert a reservation. Needs to be adapted to your own schema.
    //      * You can use the reservation object to get the data, and search for the corresponding ids in the database.
    //      */
    //     const results = await conn.query(`INSERT INTO users (first_name) VALUES (?)`,
    //         [reservation.user.firstName]
    //     );
    //     const user: RowDataPacket = results[0] as RowDataPacket;
    //     await conn.query(`INSERT INTO reservations (user_id) VALUES (?)`, [user.insertId]);

    // }, NB_RESERVATIONS);
        //     const results = await conn.query(`INSERT INTO booking (date, time, nb_participants, id_player, id_employee, id_room, status, id_promotion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    //         [reservation.Booking.date, reservation.Booking.time, reservation.Booking.nb_participants, reservation.Booking.id_player, reservation.Booking.id_employee, reservation.Booking.id_room, reservation.Booking.status, reservation.Booking.id_promotion]
    //     );
    // }, NB_RESERVATIONS);


    await generator.seedReservations(async (reservation: VDMReservation, conn: Connection): Promise<void> => {

        
        // *******************************  theme table ***************************************************
            
        const [resultsTheme] = await conn.query<ResultSetHeader>(
            `INSERT INTO theme(name, description) VALUES (?, ?)`,
            [reservation.theme.name, reservation.theme.description]
        );
        const themeId = resultsTheme.insertId;
    
        // ****************************  establishment table ***********************************************
            
        const [resultsEstablishment] = await conn.query<ResultSetHeader>(
            `INSERT INTO establishment(name, address, openHour, closeHour) VALUES (?, ?, ?, ?)`,
            [reservation.establishment.name, reservation.establishment.address, reservation.establishment.openHour, reservation.establishment.closeHour]
        );
        const establishmentId = resultsEstablishment.insertId;
    
        // *******************************  employee table ************************************************
            
        const [resultsEmployee] = await conn.query<ResultSetHeader>(
            `INSERT INTO employee(lastName, firstName, gender, email, telephone, role, id_establishment) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [reservation.employee.lastName, reservation.employee.firstName, reservation.employee.gender, reservation.employee.email, reservation.employee.telephone, reservation.employee.role, establishmentId]
        );
        const employeeId = resultsEmployee.insertId;
    
        // *******************************  employeeAvailability table ************************************
            
        const date = new Date(reservation.date).toISOString().slice(0, 19).replace('T', ' ');
    
        function parseDuration(duration) {
            return duration * 1000;
        }
    
        function padZero(num) {
            return (num < 10 ? '0' : '') + num;
        }
    
        const startTime = new Date(reservation.date).getTime();
        const endTime = startTime + parseDuration(reservation.duration);
    
        const formattedStartTime = `${padZero(new Date(startTime).getHours())}:${padZero(new Date(startTime).getMinutes())}:${padZero(new Date(startTime).getSeconds())}`;
        const formattedEndTime = `${padZero(new Date(endTime).getHours())}:${padZero(new Date(endTime).getMinutes())}:${padZero(new Date(endTime).getSeconds())}`;
    
        await conn.query<ResultSetHeader>(
            `INSERT INTO employeeAvailability(id_employee, date, start_time, end_time) VALUES (?, ?, ?, ?)`,
            [employeeId, date, formattedStartTime, formattedEndTime]
        );
    
        // *******************************   schedule Table **********************************************
            
        const [resultsSchedule] = await conn.query<ResultSetHeader>(
            `INSERT INTO schedule(id_employee, day, time) VALUES (?, ?, ?)`,
            [employeeId, reservation.schedule.day, reservation.schedule.time]
        );
        const scheduleId = resultsSchedule.insertId;

        
        // *******************************   room table **************************************************
            
        const [resultsRoom] = await conn.query<ResultSetHeader>(
            `INSERT INTO room(name, description, capacity, duration, difficulty, availability, id_theme, id_schedule, id_promotion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [reservation.room.name, reservation.room.description, reservation.room.capacity, reservation.room.duration, reservation.room.difficulty, reservation.room.availability, themeId, scheduleId, reservation.room.id_promotion]
        );
        const roomId = resultsRoom.insertId;

        // *******************************   promotion_code table ********************************************
            
        const [resultsPromotionCode] = await conn.query<ResultSetHeader>(
            `INSERT INTO promotion_code(code, description, discount_rate, start_date, end_date ) VALUES (?, ?, ?, ?, ?)`,
            [reservation.promotion_code.code, reservation.promotion_code.description, reservation.promotion_code.discountRate, reservation.promotion_code.start_date, reservation.promotion_code.end_date]
        );
        const promotionCodeId = resultsPromotionCode.insertId;
            
        // *******************************    promotion table **********************************************
            
        const [resultsPromotion] = await conn.query<ResultSetHeader>(
            `INSERT INTO promotion(id_room, name, id_promotion_code, promotion_price) VALUES (?, ?, ?, ?)`,
            [roomId, reservation.promotion.name, promotionCodeId , reservation.payment.amount]
        );
        const promotionId = resultsPromotion.insertId;
    
    
    
        // *******************************   roomPricing table *****************************************
            
        for (const price of reservation.pricing) {
            const formattedStartDate = price.date_Start.slice(0, 10);
            const formattedEndDate = price.date_End.slice(0, 10);
    
            await conn.query<ResultSetHeader>(
                `INSERT INTO room_pricing(id_room, price, date_start, date_End) VALUES (?, ?, ?, ?)`,
                [roomId, price.price, formattedStartDate, formattedEndDate]
            );
        }
    
        // *******************************   player table *************************************************
            
        const [resultsPlayer] = await conn.query<ResultSetHeader>(
            `INSERT INTO player(lastName, firstName, email, gender, address, inscriptionDate, fidelity) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [reservation.player.lastName, reservation.player.firstName, reservation.player.email, reservation.player.gender, reservation.player.address, reservation.player.inscriptionDate, reservation.player.fidelity]
        );
        const playerId = resultsPlayer.insertId;
    


        // *******************************   booking table  *****************************************
            
        const dateBooking = new Date(reservation.booking.date).toISOString().slice(0, 19).replace('T', ' ');
    
        const [resultsBooking] = await conn.query<ResultSetHeader>(
            `INSERT INTO booking(date, duration, nb_players, id_player, id_employee, id_room, status, id_promotion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [dateBooking, reservation.booking.duration, reservation.booking.nb_players, playerId, employeeId, roomId, reservation.booking.status, promotionId]
        );
        const bookingId = resultsBooking.insertId;
    
        // *******************************  feedback table *************************************************
            
        const [resultsFeedback] = await conn.query<ResultSetHeader>(
            `INSERT INTO feedback(id_booking, id_player, comment, rating, date) VALUES (?, ?, ?, ?, ?)`,
            [bookingId, playerId, reservation.feedback.comment, reservation.feedback.rating, reservation.feedback.date]
        );
        const feedbackId = resultsFeedback.insertId;
    
        // *******************************  room_statistics table *******************************************
            
        const [resultsStatistics] = await conn.query<ResultSetHeader>(
            `INSERT INTO room_statistics(id_room, nbrPlayers, id_booking) VALUES (?, ?, ?)`,
            [roomId, reservation.room_statistics.nbrPlayers, bookingId]
        );
        const statisticsId = resultsStatistics.insertId;
    
        // *******************************   payment table  *****************************************
    
        const [resultsPayment] = await conn.query<ResultSetHeader>(
        `INSERT INTO payment(id_booking, amount, payment_method, currency, date) VALUES (?, ?, ?, ?, ?)`,
        [bookingId, reservation.payment.amount, reservation.payment.type, reservation.payment.currency, dateBooking]
        );
        const paymentId = resultsPayment.insertId;
    
    // *****************
    }, NB_RESERVATIONS);


    /**
     * ======================================
     * Generate statistics reports from the database
     * ======================================
     */
    // await generator.runStatisticsQueries([
    //     `SELECT * FROM reservations`,
    //     `SELECT * FROM users`,
    // ]);
    await generator.runStatisticsQueries([
        // Employés dispo ou non 
        // Tables utilisées : employee et employeeAvailability ==> Elle utilise un lien entre employee 
        // et employeeAvailability basée sur = id_employee
        `SELECT emp.id_employee, emp.firstName, emp.lastName, 
        AVG(TIMESTAMPDIFF(HOUR, ea.start_time, ea.end_time)) AS avg_hours_available_per_day
        FROM employee emp
        JOIN employeeAvailability ea ON emp.id_employee = ea.id_employee
        GROUP BY emp.id_employee, emp.firstName, emp.lastName;`,
  
        // Calcul du revenu total des réservations avec et sans promotion, ainsi que le nombre de réservations correspondant à chaque catégorie.
        // Tables utilisées : booking, payment, promotion ==> Elle utilise un lien entre booking et payment basée sur = id_booking et un lien entre booking et promotion basée sur = id_promotion
        // inclure toutes les réservations, même celles sans paiement ou sans promotion en utilisant des jointures externes gauche


        `SELECT
            COUNT(CASE WHEN b.id_promotion IS NOT NULL THEN 1 END) AS count_with_promotion,
            SUM(CASE WHEN b.id_promotion IS NOT NULL THEN p.amount ELSE 0 END) AS revenue_with_promotion,
            COUNT(CASE WHEN b.id_promotion IS NULL THEN 1 END) AS count_without_promotion,
            SUM(CASE WHEN b.id_promotion IS NULL THEN p.amount ELSE 0 END) AS revenue_without_promotion
        FROM
            booking b
        LEFT JOIN
            payment p ON b.id_booking = p.id_booking
        LEFT JOIN
            promotion pr ON b.id_promotion = pr.id_promotion;`,
  
            
        // Occupation des établissements ciblés et profit établissement
        `SELECT 
        r.id_room, r.name, COUNT(b.id_booking) AS total_bookings, 
        AVG(p.amount) AS average_revenue_per_booking
    FROM room r
        JOIN booking b ON r.id_room = b.id_room
        JOIN payment p ON b.id_booking = p.id_booking
    GROUP BY 
        r.id_room, r.name;`,


               // Occupation des établissements ciblés et profit établissement pour une date donnée 
            //    `SELECT 
            //         r.id_room, 
            //         r.name, 
            //         COUNT(b.id_booking) AS total_bookings, 
            //         AVG(p.amount) AS average_revenue_per_booking
            //     FROM 
            //         room r
            //         JOIN booking b ON r.id_room = b.id_room
            //         JOIN payment p ON b.id_booking = p.id_booking
            //     WHERE 
            //         b.date BETWEEN '2024-03-01' AND '2024-03-31'
            //     GROUP BY 
            //         r.id_room, r.name;`,

        //  Nombre moyen de réservations par mois pour chaque booking

        `SELECT 
            YEAR(b.date) AS year,
            MONTH(b.date) AS month,
            COUNT(b.id_booking) AS total_bookings,
            SUM(p.amount) AS total_revenue,
            AVG(b.nb_players) AS average_participants_per_booking
        FROM 
            booking b
        JOIN 
            payment p ON b.id_booking = p.id_booking
        WHERE 
            b.date BETWEEN '2024-03-16' AND '2024-03-17'
        GROUP BY 
            YEAR(b.date), MONTH(b.date);`,
        
    // Revenu mensuel moyen par thème de salle 

        `SELECT 
            t.name AS theme_name,
            YEAR(b.date) AS year,
            MONTH(b.date) AS month,
            AVG(p.amount) AS average_monthly_revenue
        FROM 
            theme t
        JOIN 
            room r ON t.id_theme = r.id_theme
        JOIN 
            booking b ON r.id_room = b.id_room
        JOIN 
            payment p ON b.id_booking = p.id_booking
        GROUP BY 
            t.name, YEAR(b.date), MONTH(b.date)
        ORDER BY 
            theme_name, year, month; `,

// pourcentage d'occupation des salles par jour de la semaine en fonction du nombre total de salles disponibles
        
        `SELECT 
            DAYNAME(b.date) AS day_of_week,
            COUNT(DISTINCT b.id_booking) AS total_bookings,
            COUNT(DISTINCT b.id_room) AS total_rooms_booked,
            COUNT(DISTINCT r.id_room) AS total_rooms_available,
            (COUNT(DISTINCT b.id_room) / COUNT(DISTINCT r.id_room)) * 100 AS occupancy_percentage
        FROM 
            booking b
        JOIN 
            room r ON b.id_room = r.id_room
        GROUP BY 
            DAYNAME(b.date)
        ORDER BY 
            DAYNAME(b.date);`

      ]);

    /**
     * ======================================
     * Close the database connection
     * ======================================
     */
    await generator.connection.end();
    console.log('\x1b[32m%s\x1b[0m', '=============================');
    console.log('\x1b[32m%s\x1b[0m', 'Database successfully seeded.');
    console.log('\x1b[32m%s\x1b[0m', '=============================');

    process.exit(0);
}

main();
