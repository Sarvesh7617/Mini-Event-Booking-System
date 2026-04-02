import {Router} from "express";
import { createEvent, getAllEvents, markAttendance } from "../controllers/event.controller.js";

const router =Router() ;

router.route('/').get(getAllEvents).post(createEvent);


router.route("/:id/attendance").post(markAttendance);


export default router;