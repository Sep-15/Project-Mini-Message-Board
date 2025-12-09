const pool = require('./pool');

async function getMessages(id=null) {
    if(id){
        const {rows} = await pool.query(
            'SELECT * FROM messages WHERE id=$1',
            [id]
        )
        return rows
    }
    const {rows}=await pool.query('SELECT * FROM messages')
    return rows
}

async function createMessage(username,message) {
    await pool.query(
        'INSERT INTO messages(username,message) VALUES($1,$2)',
        [username,message]
    )
}

module.exports = { getMessages,createMessage }; 