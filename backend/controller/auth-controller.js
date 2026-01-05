import User from "../models/user-model.js";
// Home Logic

export const Home = async (req, res) => {
          try {
                    res.status(200).send("server is ready to connect  ");

          } catch (error) {
                    console.log(error);

          }
}

// Register Logic

export const register = async (req, res) => {
          try {
                    console.log(req.body)
                    const { username, email, phone, password } = req.body;
                    const userExist = await User.findOne({ email })
                    if (userExist) {
                              return res.status(400).json({ msg: "email alredy exist" });
                    }
                    const userCreated = await User.create({ username, email, phone, password })

                    res.status(200).send({ msg: userCreated });

          } catch (error) {
                    res.status(500).json("internal server error")
          }
}

// module.exports  = {Home , register}