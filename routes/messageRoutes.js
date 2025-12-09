const express=require('express')
const router=express.Router()
const {getIndex,getMessage,createMessage} = require('../controllers/messageController')

router.get('/',getIndex)
router.get('/message/:id',getMessage)
router.post('/new',createMessage)

module.exports=router