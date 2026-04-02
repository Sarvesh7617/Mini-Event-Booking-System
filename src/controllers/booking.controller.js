import {pool} from "../db/index.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";


const bookTicket = asyncHandler(async (req, res) => {
  const { user_id, event_id } = req.body;

  if (!user_id || !event_id) {
    throw new ApiError(400, "user_id and event_id are required");
  }

  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    const [eventRows] = await connection.execute(
      "SELECT total_capacity, remaining_tickets FROM events WHERE id = ?",
      [event_id]
    );

    if (eventRows.length === 0) {
      await connection.rollback();
      throw new ApiError(404, "event not found");
    }

    const { remaining_tickets } = eventRows[0];

    if (remaining_tickets <= 0) {
      await connection.rollback();
      throw new ApiError(400, "no tickets available");
    }

    const booking_code = crypto.randomUUID().toUpperCase().substring(0, 8);

    const [bookingResult] = await connection.execute(
      `INSERT INTO bookings (user_id, event_id, booking_code) VALUES (?, ?, ?)`,
      [user_id, event_id, booking_code]
    );

    await connection.execute(
      "UPDATE events SET remaining_tickets = remaining_tickets - 1 WHERE id = ?",
      [event_id]
    );

    await connection.commit();

    return res.status(201).json(
      new ApiResponse(
        201,
        { 
            booking_id: bookingResult.insertId, 
            booking_code 
        },
        "ticket booked successfully"
      )
    );
  } 
  catch (error) {
    console.log("Booking failed: ",error)
    await connection.rollback();
    throw new ApiError(500, error?.message || "Booking failed");
  } 
  finally {
    connection.release();
  }
});





const getUserBookings = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.execute(
      `SELECT
        b.id,
        b.booking_code,
        b.booking_date,
        e.title,
        e.event_date,
        e.total_capacity,
        e.remaining_tickets
      FROM bookings b
      JOIN events e ON b.event_id = e.id
      WHERE b.user_id = ?
      ORDER BY b.booking_date DESC`,
      [id]
    );
  
    return res.status(200).json(
      new ApiResponse(
        200, 
        rows, 
        "Bookings fetched successfully"
      )
    );
  } 
  catch (error) {
    console.log("fetching Booking",error)
    throw new ApiError(500,error?.message || "Internal server error")
  }
});




export {bookTicket,getUserBookings};