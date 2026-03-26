import connectDB from "./db/connectDb.js";
import app from "./app.js";


connectDB()
.then(()=>{
  app.listen(3000, () => {
  console.log("server is up and running...");
});


})
