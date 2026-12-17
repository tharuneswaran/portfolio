const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000;

const dns = require("dns")
dns.setServers(['8.8.8.8', '1.1.1.1'])

const data = [{
    "orderid": "158",
    "orderlocation": "salem",
    "orderStatus": "active",
    "orderprice": "10000",
    "orderpayment": "cod",
    "order contact": "9849982498",
    "order date": "21.12.28",
    "order time": "11.00pm",
    "order product": "keyboard",
    "shipped date": "23.1.29",
    "shipped time": "2.00pm",
    "delivered time": "11.00pm",
    "delivered date": "23.1.29",
    "shipment location": "salem",
    "transit location": "namakkal",
    "transit date": "12.1.29",
    "transit time": "12.00pm",
    "product image": "https://i5.walmartimages.com/asr/48b6c361-d1cc-4562-b5fa-a6e0b4a961c6.f471d9dcc4cb23bf3b79722e9f27961f.jpeg"
},
{
    "orderid": "173",
    "orderlocation": "salem",
    "orderStatus": "deactive",
    "orderprice": "500",
    "orderpayment": "cod",
    "order contact": "9849982498",
    "order date": "21.12.28",
    "order time": "11.00pm",
    "order product": "mouse",
    "shipped date": "23.1.29",
    "shipped time": "009",
    "delivered time": "23",
    "delivered date": "1233",
    "shipment location": "salem",
    "transit location": "namakkal",
    "transit date": "mkd",
    "transit time": "keld",
    "product image": "https://m.media-amazon.com/images/I/61hzuoXwjqL.jpghttps://m.media-amazon.com/images/I/61hzuoXwjqL.jpg"
}
]

const schema = {
    stud_id: {
        type: Number,
        require: true
    },
    name: String,
    email: String,
    pass: Number,
    age: String,
    no: String,
    otp: String
}

const punith = [{
    OrderId: 158,
    name: "pradeep",
    device: "iphone"
}, {
    OrderId: 173,
    name: "Kumar",
    device: "laptop"
}]

const products = [
    {
        name: "Keyboard",
        price: "1000",
        status: "Available",
        qty: "10"
    },
    {
        name: "Mouse",
        price: "500",
        status: "Available",
        qty: "20"
    },
    {
        name: "Monitor",
        price: "10000",
        status: "Available",
        qty: "5"
    }
]



const movieList = mongoose.model("movieList", schema)

const ProductSchema = new mongoose.Schema({
    name: String,
    price: String,
    status: String,
    qty: String
})

const Product = mongoose.model("Product", ProductSchema)



mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("mongo connect"))
    .catch((res) => console.log(res))




app.get("/", (req, res) => {
    res.send(data)
})

app.post('/contact', (req, res) => {
    console.log(req.body)
})

app.post('/add', (req, res) => {
    movieList.create(req.body)
})

app.get('/pr', (req, res) => {
    res.send(punith)
})

app.post('/pr', (req, res) => {
    movieList.create(req.body)
})

app.get('/add/:id', async (req, res) => {
    const users = await movieList.findOne({ otp: req.params.id })
    res.send(users)
})

app.post('/newProducts', (req, res) => {
    const Total = Product.create(req.body)
    res.json(Total)
})

app.post('/addProduct', async (req, res) => {
    try {
        const Post = await Product.create(req.body)
        res.status(201).json(Post)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/addProduct', async (req, res) => {
    try {
        const prod = await Product.find()
        res.json(prod)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/addProduct/:id', async (req, res) => {
    const prod = await Product.findOne({ name: req.params.id })
    res.send(prod)
})

app.put('/addProduct/:id', async (req, res) => {
    const prod = await Product.findOneAndUpdate(
        { name: req.params.id },
        req.body,
        { new: true }
    )
    res.json(prod)
})

app.delete('/addProduct/:id', async (req, res) => {
    const prod = await Product.findOneAndDelete(
        { name: req.params.id }
    )
    res.json(prod)
})

app.listen(PORT, () => {
    console.log("App is working on localhost:" + PORT)
})