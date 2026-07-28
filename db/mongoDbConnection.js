import {MongoClient, ObjectId} from 'mongodb'
import dotenv from 'dotenv/config'

const client = new MongoClient(process.env.MONGODB_URI)

try {
    await client.connect()
    console.log("mnogodb connected seccfuly");
    
} catch (err) {
    console.log("mongodb failed to connect", {message: err});
    process.exit()
}

const db = client.db("roboticsLab")
export default db




