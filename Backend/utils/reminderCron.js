import cron from "node-cron";
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/userModel.js";
import { sendAppointmentReminder } from "./emailService.js";

/**
 * Parse a slot date string like "13-4-2026" and time like "02:30 PM"
 * into a JS Date object.
 */
const parseAppointmentDate = (slotDate, slotTime) => {
  const parts = slotDate.split("-");
  const day = parseInt(parts[0]);
  const month = parseInt(parts[1]) - 1; // 0-indexed
  const year = parseInt(parts[2]);

  const [time, period] = slotTime.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return new Date(year, month, day, hours, minutes);
};

/**
 * Start the appointment reminder cron job.
 * Runs every 30 minutes, checks for appointments within the next 34 hours
 * that haven't been reminded yet, and sends email reminders.
 */
const startReminderCron = () => {
  // Run every 30 minutes
  cron.schedule("*/30 * * * *", async () => {
    try {
      console.log("🔔 Running appointment reminder check...");

      const now = new Date();
      const reminderWindowEnd = new Date(now.getTime() + 34 * 60 * 60 * 1000); // 34 hours from now
      const reminderWindowStart = new Date(now.getTime() + 33 * 60 * 60 * 1000); // 33 hours from now (to avoid duplicate sends)

      // Find all upcoming, non-cancelled, non-completed appointments
      // that haven't already been reminded
      const appointments = await appointmentModel.find({
        cancelled: false,
        isCompleted: false,
        reminderSent: { $ne: true },
      });

      let remindersSent = 0;

      for (const appointment of appointments) {
        try {
          const appointmentDate = parseAppointmentDate(
            appointment.slotDate,
            appointment.slotTime
          );

          // Check if appointment is within the 34-hour window
          if (appointmentDate > now && appointmentDate <= reminderWindowEnd) {
            // Get user email
            const user = await userModel.findById(appointment.userId);
            if (!user || !user.email) continue;

            const sent = await sendAppointmentReminder(
              user.email,
              user.name || "Patient",
              appointment.docData.name,
              appointment.docData.speciality,
              appointment.slotDate,
              appointment.slotTime,
              appointment.docData.address
            );

            if (sent) {
              // Mark as reminded so we don't send again
              await appointmentModel.findByIdAndUpdate(appointment._id, {
                reminderSent: true,
              });
              remindersSent++;
            }
          }
        } catch (innerErr) {
          console.log(
            `Failed to process reminder for appointment ${appointment._id}:`,
            innerErr.message
          );
        }
      }

      if (remindersSent > 0) {
        console.log(`📧 Sent ${remindersSent} appointment reminder(s)`);
      } else {
        console.log("✅ No reminders needed at this time");
      }
    } catch (err) {
      console.log("Reminder cron error:", err.message);
    }
  });

  console.log("⏰ Appointment reminder cron job started (runs every 30 min)");
};

export default startReminderCron;
