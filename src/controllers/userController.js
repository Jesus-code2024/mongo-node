import User from "../models/User.js";

export const createUser = async (req, res) => {
  try {
    const { name, lastName, email, age, phoneNumber, password } = req.body;

    const newUser = new User({
      name,
      lastName,
      email,
      age,
      phoneNumber,
      password
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el usuario" });
  }
};