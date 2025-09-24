const mongoose = require("mongoose");
 
 async  function db()
 {
     try {
         await  mongoose.connect("mongodb://localhost:27017/insta")
          console.log("database is connected")
     } catch (error) {
        console.error("database error:", error);
     }
 }
  module.exports = db;