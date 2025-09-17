import { db } from "../connect.js";
import bcrypt from "bcryptjs";

export const register = (req, res) => {
  const q = "SELECT * FROM users WHERE username = ?"; // req.body.username
  db.query(q, [req.body.username], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length) return res.status(409).json("User already exist!");
  });
  // create new user
  //Hash the password
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(req.body.password, salt);
  // this will be returned the encrypted password
  const qp =
    "INSERT INTO users(`username`, `email` , `password` , `name`) VALUE (?)";

  const values = [
    req.body.username,
    req.body.email,
    hashedPassword,
    req.body.name,
  ];
  db.query(qp, [values], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json("User has been created");
  });
};
export const login = (req, res) => {};
export const logout = (req, res) => {};
