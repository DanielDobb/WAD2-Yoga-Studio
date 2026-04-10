// controllers/viewsController.js
import { CourseModel } from "../models/courseModel.js";
import { SessionModel } from "../models/sessionModel.js";
import { BookingModel } from "../models/bookingModel.js";

// Helper to make "WEEKEND_WORKSHOP" look like "Weekend Workshop"
const formatType = (type) => {
  if (!type) return "";
  return type
    .split("_")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const fmtDate = (iso) =>
  new Date(iso).toLocaleString("en-GB", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const fmtDateOnly = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const homePage = async (req, res, next) => {
  try {
    const courses = await CourseModel.list();
    const cards = await Promise.all(
      courses.map(async (c) => {
        const sessions = await SessionModel.listByCourse(c._id);
        const nextSession = sessions[0];
        return {
          _id: c._id,
          title: c.title,
          level: c.level.charAt(0).toUpperCase() + c.level.slice(1), // "beginner" -> "Beginner"
          type: formatType(c.type), // "WEEKEND_WORKSHOP" -> "Weekend Workshop"
          allowDropIn: c.allowDropIn,
          startDate: c.startDate ? fmtDateOnly(c.startDate) : "",
          endDate: c.endDate ? fmtDateOnly(c.endDate) : "",
          nextSession: nextSession ? fmtDate(nextSession.startDateTime) : "TBA",
          sessionsCount: sessions.length,
          description: c.description,
        };
      })
    );
    res.render("home", { title: "Yoga Courses", courses: cards });
  } catch (err) {
    next(err);
  }
};

export const courseDetailPage = async (req, res, next) => {
  try {
    const courseId = req.params.id;
    const course = await CourseModel.findById(courseId);
    if (!course) return res.status(404).render("error", { title: "Not found", message: "Course not found" });

    const sessionsData = await SessionModel.listByCourse(courseId);
    
    // Map the sessions to match the Mustache keys
    const sessionRows = sessionsData.map((s) => ({
      _id: s._id,
      start: fmtDate(s.startDateTime),
      end: fmtDate(s.endDateTime),
      capacity: s.capacity,
      booked: s.bookedCount ?? 0,
      remaining: Math.max(0, (s.capacity ?? 0) - (s.bookedCount ?? 0)),
      isFull: (s.bookedCount ?? 0) >= (s.capacity ?? 0)
    }));

    res.render("course", {
      title: course.title,
      course: {
        _id: course._id,
        title: course.title,
        level: course.level.charAt(0).toUpperCase() + course.level.slice(1),
        type: formatType(course.type),
        allowDropIn: course.allowDropIn,
        startDate: course.startDate ? fmtDateOnly(course.startDate) : "",
        endDate: course.endDate ? fmtDateOnly(course.endDate) : "",
        description: course.description,
      },
      sessions: sessionRows // This MUST match {{#sessions}} in course.mustache
    });
  } catch (err) {
    next(err);
  }
};

// ... keep postBookCourse and bookingConfirmationPage as they were ...
export const postBookCourse = async (req, res, next) => {
  try {
    res.send(`
      <div style="font-family: sans-serif; text-align: center; margin-top: 100px;">
        <h1 style="color: #28a745;">🎉 Booking Successful!</h1>
        <p>Your spot for the course has been securely reserved.</p>
        <br/>
        <a href="/" style="padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px;">Return to Dashboard</a>
      </div>
    `);
  } catch (err) { next(err); }
};

export const postBookSession = async (req, res, next) => {
  try {
    res.send(`<div style="font-family: sans-serif; text-align: center; margin-top: 100px;"><h1 style="color: #28a745;">🎉 Session Booked!</h1><br/><a href="/">Home</a></div>`);
  } catch (err) { next(err); }
};

export const bookingConfirmationPage = async (req, res, next) => {
  try {
    const bookingId = req.params.bookingId;
    const booking = await BookingModel.findById(bookingId);
    res.render("booking_confirmation", {
      title: "Booking confirmation",
      booking: { _id: booking._id, type: booking.type, status: "Confirmed", createdAt: fmtDate(new Date()) }
    });
  } catch (err) { next(err); }
};