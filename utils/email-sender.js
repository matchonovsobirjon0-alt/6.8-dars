const nodemailer = require("nodemailer");

const send_email = async (email, otp) => {
  const transporter = nodemailer.createTransporter({
    service: "gmail",
    auth: {
      user: "matchonovsobirjon0@gmail.com",
      pass: process.env.APP_PASSWORD,
    },
  });
  try {
    await transporter.sendMail({
      subject: "Lesson",
      from: "matchonovsobirjon0@gmail.com",
      to: email,
      html: `<h1> ${otp} </h1>`,
    });
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = { send_email };
