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
app.post("/api/submit-cat", async(req,res) => {
    main(res.req.body.catName)

})

app.listen(PORT, ()=>{
    console.log("API is listening on Port:",PORT)
})
async function main(kittenName) {

    await mongoose.connect('mongodb://munachisouwakwe_db_user:4esjcY2iZ8uq66Mc@ac-dym0eyw-shard-00-00.4uq3x16.mongodb.net:27017,ac-dym0eyw-shard-00-01.4uq3x16.mongodb.net:27017,ac-dym0eyw-shard-00-02.4uq3x16.mongodb.net:27017/?ssl=true&replicaSet=atlas-jxktjb-shard-0&authSource=admin&appName=Cluster0')

    const kittySchema = new mongoose.Schema({name:String})

    const kitten = new mongoose.model('kitten', kittySchema)

    const kitty1 = new kitten({name:kittenName})

    console.log(kitty1.name)

    kitty1.save()
}