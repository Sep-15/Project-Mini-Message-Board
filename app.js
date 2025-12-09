require('dotenv').config()
const express=require('express')
const path=require('node:path')
const PORT = process.env.PORT || 3000;
const app=express()

app.set('views',path.join(__dirname,'views'));
app.set('view engine','ejs')

app.use(express.urlencoded({extended:true}))

const messageRouters=require('./routes/messageRoutes')
app.use(messageRouters)

app.listen(PORT, () => console.log(`listening on ${PORT}`));