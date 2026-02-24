const express = require('express')
const { ObjectId } = require('mongodb')
const app = express()
const mongoClient = require('mongodb').MongoClient
const objetId = require('mongodb').ObjectId
const client = new mongoClient('mongodb://localhost:27017/')
client.connect()

    .then(() => {
        console.log("Connection Successfully");
    })
    .catch((error) => {
        console.log(error)
    })

const database = client.db('mongoDb')
const collection = database.collection('user')

app.get('/', async (req, res) => {

    const data = await collection.find().toArray()
    res.render("index.ejs", { data ,editData:null})
})

//createData
app.get('/createData', async (req, res) => {
    const data = req.query

    if(data.id != ''){
        collection.updateOne({_id: new ObjectId(data.id)},{$set:data})
    }
    else{
          await collection.insertOne(data)
    }

    res.redirect('/')
})

//deleteData
app.get('/deleteData/:id',async(req,res)=>{
    const deleteId = req.params.id
    await collection.deleteOne({_id: new ObjectId(deleteId)})
    res.redirect('/')
})

//updateData
app.get('/editData/:id',async(req,res)=>{
    const editId = req.params.id
    const editData = await collection.findOne({_id: new ObjectId(editId)})
    const data = await collection.find().toArray()
    // res.redirect('/')
    res.render('index.ejs',{editData,data})
 })

app.listen(3000)