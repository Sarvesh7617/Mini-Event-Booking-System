import { pool } from "../db/index.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {ApiError} from "../utils/ApiError.js";



const createEvent = asyncHandler(async (req, res) => {
  try {
    const { title, description, event_date, total_capacity } = req.body;

    //  Validation
    if (!title || !event_date || !total_capacity) {
      throw new ApiError(400, "Title, event_date and total_capacity are required");
    }

    //  Insert Query
    const [result] = await pool.query(
      `INSERT INTO events 
       (title, description, event_date, total_capacity, remaining_tickets)
       VALUES (?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        event_date,
        total_capacity,
        total_capacity 
      ]
    );

    //  Response
    return res.status(201).json(
      new ApiResponse(
        201,
        { 
            eventId: result.insertId 
        },
        "event created successfully"
      )
    );

  } catch (error) {
    console.error("CREATE EVENT ERROR ", error);
    throw new ApiError(500, error?.message || "Failed to create event");
  }
});



const getAllEvents = asyncHandler(async (_, res) => {
    
  try {
        const [rows] = await pool.query(
        "SELECT * FROM events WHERE event_date >= NOW() ORDER BY event_date ASC"
        );
        return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                rows,
                "event fetching successfully"
            )
        ) 
    }
    catch (error) {
        console.error(error);
        throw new ApiError(500,error?.message || "Internal Server error")
    };

});



const markAttendance = asyncHandler(async (req, res) => {
  const { id: event_id } = req.params;
  const { code } = req.body;

  if (!code) {
    throw new ApiError(400, "Booking code is required");
  }

  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    // 1. booking code se booking dhundho, saath hi event match karo
    const [bookingRows] = await connection.execute(
      `
        SELECT b.id, b.user_id, b.booking_code
        FROM bookings b
        JOIN events e ON b.event_id = e.id
        WHERE e.id = ? AND b.booking_code = ?
        LIMIT 1
      `,
      [event_id, code]
    );

    if (bookingRows.length === 0) {
      await connection.rollback();
      throw new ApiError(404, "No booking found with this code and event");
    }

    const booking = bookingRows[0];

    // 2. pehle se attendance mark hua hai ya nahi
    const [attendanceRows] = await connection.execute(
      "SELECT id FROM attendance WHERE booking_id = ?",
      [booking.id]
    );

    if (attendanceRows.length > 0) {
      await connection.rollback();
      throw new ApiError(400, "Already marked as attended");
    }

    // 3. mark attendance
    await connection.execute("INSERT INTO attendance (booking_id) VALUES (?)", [
      booking.id,
    ]);

    await connection.commit();

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          booking_id: booking.id,
          booking_code: booking.booking_code,
          message: "Attendance marked successfully",
        },
        "Attendance recorded"
      )
    );
  } 
  catch (error) {
    await connection.rollback();
    throw new ApiError(
      500,
      error?.message || "Failed to record attendance"
    );
  } 
  finally {
    connection.release();
  }
});



export {getAllEvents,createEvent,markAttendance};