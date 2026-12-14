const { read_file } = require("../utils/file-system");
const bcryptjs = require("bcryptjs");
const uuid = require("uuid");

const register = async (req, res) => {
  const { username, email, password } = req.body;
  const users = read_file("auth.json");
  const foundUser = users.find((item) => item.email === email);
  const otp = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 10),
  ).join("");
  const otpTime = Date.now() + 120000;
  const hash = await bcryptjs.hash(password, 12);
  if (foundUser) {
    users.forEach((u) => {
      if (u.id === foundUser.id) {
        //
        u.otp = otp;
        u.otpTime = otpTime;
        u.password = hash;
      }
    });

    write_file("auth.json", users);
    await send_email(email, otp);
    res.json({ message: "Emailingizga tasdiqlash kodi yuborildi" });
  }
  users.push({
    id: uuid.v4(),
    email,
    username,
    password: hash,
    otp,
    otpTime,
    isVerified: false,
  });

  write_file("auth.json", users);
  await send_email(email, otp);
  res.json({ message: "Emailingizga tasdiqlash kodi yuborildi" });
};
module.exports = { register };
