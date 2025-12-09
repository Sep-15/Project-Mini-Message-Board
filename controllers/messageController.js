const db=require('../db/queires.js')

const getIndex=async (req,res)=>{
    const messages= await db.getMessages()
    res.render('index', { title: 'mini-messageboard', messages });
}

const getMessage=async (req,res)=>{
    const id=req.params.id
    const messages=await db.getMessages(id)
    const message=messages[0]
    if(message){
        res.render('message',{title:'more',message})
    }else{
        res.status(404).send('404')
    }
    
}

const createMessage=async(req,res)=>{    
    const username=req.body.username
    const message=req.body.message
    await db.createMessage(username,message)
    res.redirect("/")
}

module.exports={getIndex,getMessage,createMessage}