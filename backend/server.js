
import express from 'express'
const app = express ();
import connectDb from "./utils/db.js";
import router from "./Router/auth-router.js";


app.use(express.json());
app.use("/api/auth" , router)



const PORT = 3000;
connectDb().then(() => {

app.listen(PORT ,() => {
          console.log(`Server is running in http://localhost:${PORT}/`)
})

});