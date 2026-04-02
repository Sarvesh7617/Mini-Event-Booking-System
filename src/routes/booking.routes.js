import { Router } from "express";
import { bookTicket, getUserBookings } from "../controllers/booking.controller.js";



const router=Router();


router.route("/").post(bookTicket);

router.route("/users/:id").get(getUserBookings);



export default router;