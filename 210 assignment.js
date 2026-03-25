const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = 3000
const errorMSG = {}
const status = {}

app.use(express.urlencoded({extended:true}))

app.get("/api/server/status",(req,res) => {
    status.msg = "Server is up and ready";
    res.json(status)
})
await mongoose.connect('mongodb+srv://munachisouwakwe_db_user:<db_password>@cluster0.4uq3x16.mongodb.net/?appName=Cluster0')
app.listen(PORT, ()=>{
    console.log("API is listening on Port:", PORT)
    //main()
})