import nodemailer from "nodemailer";

// Create reusable transporter using Gmail SMTP
const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// ── Beautiful HTML email template ─────────────────────────────────────────────
const baseTemplate = (title, content, footer = "") => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2ff; }
    .container { max-width: 600px; margin: 0 auto; padding: 32px 16px; }
    .card { background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 40px rgba(95,111,255,0.12); }
    .header { background: linear-gradient(135deg, #5f6FFF 0%, #7c3aed 100%); padding: 32px; text-align: center; }
    .header h1 { color: #ffffff; font-size: 24px; margin: 0 0 6px 0; font-weight: 800; }
    .header p { color: rgba(255,255,255,0.85); font-size: 14px; margin: 0; }
    .body { padding: 32px; }
    .greeting { font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 16px; }
    .message { font-size: 15px; color: #475569; line-height: 1.7; margin-bottom: 24px; }
    .info-card { background: #f8f9ff; border-radius: 14px; padding: 20px; border: 1px solid #e2e5ff; margin-bottom: 24px; }
    .info-row { display: flex; align-items: center; padding: 8px 0; border-bottom: 1px solid #eef0ff; }
    .info-row:last-child { border-bottom: none; }
    .info-label { font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px; min-width: 120px; }
    .info-value { font-size: 14px; color: #1e293b; font-weight: 600; }
    .highlight { display: inline-block; background: linear-gradient(135deg, #5f6FFF, #7c3aed); color: #fff; padding: 10px 28px; border-radius: 12px; font-weight: 700; font-size: 14px; text-decoration: none; margin: 8px 0; }
    .footer { text-align: center; padding: 24px 32px; border-top: 1px solid #f1f5f9; }
    .footer p { font-size: 12px; color: #94a3b8; margin: 0; }
    .logo { font-size: 28px; font-weight: 800; color: #fff; letter-spacing: -0.5px; }
    .emoji-icon { font-size: 40px; display: block; margin-bottom: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="header">
        <div class="logo">💊 Prescripto</div>
        <p>${title}</p>
      </div>
      <div class="body">
        ${content}
      </div>
      <div class="footer">
        <p>© ${new Date().getFullYear()} Prescripto — Your Health, Our Priority</p>
        ${footer}
      </div>
    </div>
  </div>
</body>
</html>
`;

// ── Send Booking Confirmation Email ───────────────────────────────────────────
export const sendBookingConfirmation = async (userEmail, userName, doctorName, speciality, slotDate, slotTime, fees, address) => {
  try {
    const transporter = createTransporter();
    const addressLine = address ? `${address.line1 || ""}, ${address.line2 || ""}` : "Visit the clinic";
    const content = `
      <div class="greeting">Hi ${userName} 👋</div>
      <div class="message">
        Your appointment has been successfully booked! Here are the details:
      </div>
      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🩺 Doctor</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${doctorName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🏥 Speciality</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${speciality}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📅 Date</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🕐 Time</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotTime}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">💰 Fees</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">₹${fees}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📍 Location</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${addressLine}</td>
          </tr>
        </table>
      </div>
      <div class="message" style="background: #fefce8; padding: 14px 18px; border-radius: 12px; border: 1px solid #fef08a;">
        ⏳ <strong>Note:</strong> Your appointment is pending confirmation from the doctor. You'll receive a notification once it's accepted.
      </div>
    `;

    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `✅ Appointment Booked — Dr. ${doctorName} on ${slotDate}`,
      html: baseTemplate("Appointment Confirmation", content),
    });

    console.log(`📧 Booking confirmation email sent to ${userEmail}`);
    return true;
  } catch (err) {
    if (err.message.includes('Invalid login') || err.message.includes('Username and Password not accepted')) {
      console.log("📧 Email sending skipped: Gmail App Password not configured.");
    } else {
      console.log("Email sending failed:", err.message);
    }
    return false;
  }
};

// ── Send Appointment Reminder Email (34 hrs before) ──────────────────────────
export const sendAppointmentReminder = async (userEmail, userName, doctorName, speciality, slotDate, slotTime, address) => {
  try {
    const transporter = createTransporter();
    const addressLine = address ? `${address.line1 || ""}, ${address.line2 || ""}` : "Visit the clinic";

    const content = `
      <div class="greeting">Reminder for ${userName} 🔔</div>
      <div class="message">
        Your appointment is coming up soon! Don't forget to attend.
      </div>
      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🩺 Doctor</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${doctorName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🏥 Speciality</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${speciality}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📅 Date</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🕐 Time</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📍 Location</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${addressLine}</td>
          </tr>
        </table>
      </div>
      <div class="message" style="background: #f0fdf4; padding: 14px 18px; border-radius: 12px; border: 1px solid #bbf7d0;">
        💡 <strong>Tips:</strong> Please arrive 10 minutes early. Carry any previous medical records or prescriptions.
      </div>
    `;

    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `⏰ Appointment Reminder — Dr. ${doctorName} on ${slotDate} at ${slotTime}`,
      html: baseTemplate("Appointment Reminder", content),
    });

    console.log(`📧 Reminder email sent to ${userEmail}`);
    return true;
  } catch (err) {
    if (err.message.includes('Invalid login') || err.message.includes('Username and Password not accepted')) {
      console.log("📧 Reminder email skipped: Gmail App Password not configured.");
    } else {
      console.log("Reminder email sending failed:", err.message);
    }
    return false;
  }
};

// ── Send Cancellation Email ──────────────────────────────────────────────────
export const sendCancellationEmail = async (userEmail, userName, doctorName, slotDate, slotTime, address) => {
  try {
    const transporter = createTransporter();
    const addressLine = address ? `${address.line1 || ""}, ${address.line2 || ""}` : "Visit the clinic";

    const content = `
      <div class="greeting">Hi ${userName},</div>
      <div class="message">
        Your appointment has been cancelled. Here are the details:
      </div>
      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🩺 Doctor</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${doctorName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📅 Date</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🕐 Time</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📍 Location</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${addressLine}</td>
          </tr>
        </table>
      </div>
      <div class="message" style="background: #fef2f2; padding: 14px 18px; border-radius: 12px; border: 1px solid #fecaca;">
        🔄 You can book a new appointment anytime by visiting our platform.
      </div>
    `;

    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `❌ Appointment Cancelled — Dr. ${doctorName} on ${slotDate}`,
      html: baseTemplate("Appointment Cancelled", content),
    });

    console.log(`📧 Cancellation email sent to ${userEmail}`);
    return true;
  } catch (err) {
    if (err.message.includes('Invalid login') || err.message.includes('Username and Password not accepted')) {
      console.log("📧 Cancellation email skipped: Gmail App Password not configured.");
    } else {
      console.log("Cancellation email sending failed:", err.message);
    }
    return false;
  }
};

// ── Send Acceptance Email ──────────────────────────────────────────────────
export const sendAppointmentAcceptedEmail = async (userEmail, userName, doctorName, slotDate, slotTime) => {
  try {
    const transporter = createTransporter();

    const content = `
      <div class="greeting">Hi ${userName},</div>
      <div class="message">
        Great news! Your appointment has been <strong>Accepted</strong> by the doctor. You can now proceed to make the payment online or simply visit the clinic.
      </div>
      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🩺 Doctor</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${doctorName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📅 Date</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotDate}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🕐 Time</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${slotTime}</td>
          </tr>
        </table>
      </div>
      <div class="message" style="background: #f0fdf4; padding: 14px 18px; border-radius: 12px; border: 1px solid #bbf7d0;">
        💳 Log in to your dashboard to complete the payment for this appointment.
      </div>
    `;

    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `✅ Appointment Accepted — Dr. ${doctorName} on ${slotDate}`,
      html: baseTemplate("Appointment Accepted", content),
    });

    console.log(`📧 Acceptance email sent to ${userEmail}`);
    return true;
  } catch (err) {
    if (err.message.includes('Invalid login') || err.message.includes('Username and Password not accepted')) {
      console.log("📧 Acceptance email skipped: Gmail App Password not configured.");
    } else {
      console.log("Acceptance email sending failed:", err.message);
    }
    return false;
  }
};

// ── Send Reschedule Email ──────────────────────────────────────────────────
export const sendAppointmentRescheduledEmail = async (userEmail, userName, doctorName, newSlotDate, newSlotTime, address) => {
  try {
    const transporter = createTransporter();
    const addressLine = address ? `${address.line1 || ""}, ${address.line2 || ""}` : "Visit the clinic";

    const content = `
      <div class="greeting">Hi ${userName},</div>
      <div class="message">
        Your appointment with Dr. ${doctorName} has been <strong>Rescheduled</strong>. Here are your new appointment details:
      </div>
      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🩺 Doctor</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${doctorName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📅 New Date</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${newSlotDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eef0ff;">
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">🕐 New Time</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${newSlotTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: 600; width: 120px;">📍 Location</td>
            <td style="padding: 10px 0; font-size: 14px; color: #1e293b; font-weight: 600;">${addressLine}</td>
          </tr>
        </table>
      </div>
      <div class="message" style="background: #fefce8; padding: 14px 18px; border-radius: 12px; border: 1px solid #fef08a;">
        🔄 If this new time does not work for you, please cancel and book a new slot from the dashboard.
      </div>
    `;

    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `🕒 Appointment Rescheduled — Dr. ${doctorName}`,
      html: baseTemplate("Appointment Rescheduled", content),
    });

    console.log(`📧 Reschedule email sent to ${userEmail}`);
    return true;
  } catch (err) {
    if (err.message.includes('Invalid login') || err.message.includes('Username and Password not accepted')) {
      console.log("📧 Reschedule email skipped: Gmail App Password not configured.");
    } else {
      console.log("Reschedule email sending failed:", err.message);
    }
    return false;
  }
};
