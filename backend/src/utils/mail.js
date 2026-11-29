// ---- sending emails ----
// Mailgen  = builds a good looking email for us
// nodemailer = actually sends it
// (the first import below is left over and not used)
import { text } from "express";
import Mailgen from "mailgen";
import nodemailer from "nodemailer";


// options = { email, subject, mailGenContent }
// Used by forgotPassword to send the reset link.
const sendMail = async (options) => {
  // The name and link shown at the top of every email
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "AVANYA",
      link: process.env.CLIENT_URL || "https://avanya.in",
    },
  });

  // Same email in two forms: html for normal mail apps,
  // plain text for old ones. We send both.
  const emailBody = mailGenerator.generate(options.mailGenContent);
  const emailText = mailGenerator.generatePlaintext(options.mailGenContent);

  // The transporter is the post office - which server to
  // use and the login for it. All of it sits in .env.
  // NOTE: line below says process.emit, it should be
  // process.env. A small typo, good one to spot.
  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT || 2525,
    secure: false,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  // The letter itself: from, to, subject and the body
  const mail = {
    from: "<hello@avanya.in>",
    to: options.email,
    subject: options.subject,
    text: emailText,
    html: emailBody,
  };

  try {
    // send it. try/catch so a mail failure does not crash
    // the whole server
    await transporter.sendMail(mail);
  } catch (error) {
    console.error("Email Failed", error);
  }
};


// This does NOT send anything. It only writes the words of
// the reset email and puts the link inside the button.
const forgotPasswordMailGenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro:
        "Welcome to Homely Hub App! We are sending you the link to reset the password",
      action: {
        instructions: "To reset your password please click here",
        button: {
          color: "#22FF",
          text: "Reset your password",
          link: passwordResetUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to the email, we would love to help you",
    },
  };
};


// Booking Confirmation email for Guest
const bookingConfirmationMailGenContent = ({ guestName, propertyName, checkIn, checkOut, nights, guests, totalAmount, bookingId }) => {
  return {
    body: {
      name: guestName,
      intro: `Your booking for ${propertyName} has been confirmed!`,
      table: {
        data: [
          { Item: "Property", Details: propertyName },
          { Item: "Check-in", Details: new Date(checkIn).toLocaleDateString("en-IN") },
          { Item: "Check-out", Details: new Date(checkOut).toLocaleDateString("en-IN") },
          { Item: "Duration", Details: `${nights} night(s)` },
          { Item: "Guests", Details: `${guests} guest(s)` },
          { Item: "Total Paid", Details: `Rs. ${Number(totalAmount).toLocaleString("en-IN")}` },
        ],
      },
      action: {
        instructions: "You can view your booking details and download the invoice here:",
        button: {
          color: "#059669",
          text: "View My Booking",
          link: `${process.env.CLIENT_URL || "http://localhost:5173"}/user/mybookings/${bookingId}`,
        },
      },
      outro: "Thank you for choosing AVANYA. Have a fantastic stay!",
    },
  };
};

// Host Notification email when new booking is confirmed
const hostBookingNotificationMailGenContent = ({ hostName, guestName, propertyName, checkIn, checkOut, nights, guests, payoutAmount }) => {
  return {
    body: {
      name: hostName || "Host",
      intro: `Good news! You have a new confirmed reservation for ${propertyName}.`,
      table: {
        data: [
          { Item: "Guest Name", Details: guestName },
          { Item: "Dates", Details: `${new Date(checkIn).toLocaleDateString("en-IN")} to ${new Date(checkOut).toLocaleDateString("en-IN")}` },
          { Item: "Duration", Details: `${nights} night(s)` },
          { Item: "Guests", Details: `${guests}` },
          { Item: "Estimated Payout", Details: `Rs. ${Number(payoutAmount).toLocaleString("en-IN")}` },
        ],
      },
      action: {
        instructions: "Manage your reservations and calendar on your host dashboard:",
        button: {
          color: "#059669",
          text: "Go to Host Dashboard",
          link: `${process.env.CLIENT_URL || "http://localhost:5173"}/accomodation`,
        },
      },
      outro: "Need to communicate with your guest? Use AVANYA Guest Chat.",
    },
  };
};

// Booking Cancellation email
const bookingCancellationMailGenContent = ({ name, propertyName, checkIn, checkOut, refundStatus, bookingId }) => {
  return {
    body: {
      name,
      intro: `Your booking for ${propertyName} has been cancelled as requested.`,
      table: {
        data: [
          { Item: "Booking ID", Details: String(bookingId) },
          { Item: "Original Dates", Details: `${new Date(checkIn).toLocaleDateString("en-IN")} - ${new Date(checkOut).toLocaleDateString("en-IN")}` },
          { Item: "Refund Status", Details: refundStatus || "Eligible for refund per cancellation policy" },
        ],
      },
      action: {
        instructions: "Find another place for your next trip on AVANYA:",
        button: {
          color: "#059669",
          text: "Explore Other Stays",
          link: `${process.env.CLIENT_URL || "http://localhost:5173"}`,
        },
      },
      outro: "If you have any questions regarding your refund, reply to this email.",
    },
  };
};

// Welcome email on signup
const welcomeMailGenContent = (username) => {
  return {
    body: {
      name: username,
      intro: "Welcome to AVANYA! Find authentic stays and memorable holiday experiences across India.",
      action: {
        instructions: "Start exploring verified stays now:",
        button: {
          color: "#059669",
          text: "Explore AVANYA",
          link: `${process.env.CLIENT_URL || "http://localhost:5173"}`,
        },
      },
      outro: "AVANYA Team is here to help you travel with comfort and peace of mind.",
    },
  };
};

export {
  sendMail,
  forgotPasswordMailGenContent,
  bookingConfirmationMailGenContent,
  hostBookingNotificationMailGenContent,
  bookingCancellationMailGenContent,
  welcomeMailGenContent,
};

