import cors from 'cors';
import express from 'express';


const app=express();


app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))


app.use(express.json());





import eventRouter from "./routes/event.routes.js";
import bookingRouter from "./routes/booking.routes.js";

app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings",bookingRouter);


export {app};