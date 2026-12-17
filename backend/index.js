const express=require("express")
const cors=require("cors")

//origin

const mongoose=require("mongoose")

require("dotenv").config()

const app=express()

app.use(cors({origin:[]}))
const PORT = process.env.PORT;

const dns = require("dns")
dns.setServers (['8.8.8.8','1.1.1.1'])

const data=[{
    "orderid":"158",
    "orderlocation":"salem",
    "orderStatus":"active",
    "orderprice":"10000",
    "orderpayment":"cod",
    "order contact" :"9849982498",
    "order date":"21.12.28",
    "order time":"11.00pm",
    "order product":"keyboard",
    "shipped date" :"23.1.29",
    "shipped time" :"2.00pm",
    "delivered time":"11.00pm",
    "delivered date":"23.1.29",
    "shipment location":"salem",
    "transit location":"namakkal",
    "transit date" :"12.1.29",
    "transit time":"12.00pm",
    "product image":"https://i5.walmartimages.com/asr/48b6c361-d1cc-4562-b5fa-a6e0b4a961c6.f471d9dcc4cb23bf3b79722e9f27961f.jpeg"
},
{
    "orderid":"173",
    "orderlocation":"salem",
    "orderStatus":"deactive",
    "orderprice":"500",
    "orderpayment":"cod",
    "order contact" :"9849982498",
    "order date":"21.12.28",
    "order time":"11.00pm",
    "order product":"mouse",
    "shipped date" :"23.1.29",
    "shipped time" :"009",
    "delivered time":"23",
    "delivered date":"1233",
    "shipment location":"salem",
    "transit location":"namakkal",
    "transit date" :"mkd",
    "transit time":"keld",
    "product image":"https://m.media-amazon.com/images/I/61hzuoXwjqL.jpghttps://m.media-amazon.com/images/I/61hzuoXwjqL.jpg"
}
]

app.use(express.json());
app.post('/contact',(req,res)=>{
    console.log(req.body)
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongo connect"))
.catch((res)=>console.log(res))


app.listen(4000,()=>{
    console.log("App is working on localhost:" +4000)
});

app.get("/",(req,res)=>{
    res.send(data)
})

const schema={
       Proid : Number,
       Proname:String,
       Proprice:Number,
       Qty: String
}

const eone=mongoose.model("eone",schema)


app.post('/add',(req,res)=>{
    eone.create(req.body)
    
})

app.get('/add/:id',async(req,res)=>{
    const users=await eone.findOne({Qty:req.params.id})
         res.send(users)
})
app.get('/add',async(req,res)=>{
    const users=await eone.find()
         res.send(users)
})