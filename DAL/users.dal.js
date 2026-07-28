import db from '../db/mongoDbConnection.js'
import { ObjectId } from 'mongodb'

const users = db.collection("users")

async function creatUser(user) {
    const res = await users.insertOne(user)
    return {_id: res.insertedId, ...user}
}

async function getUser(id) {
    return users.findOne({_id: new ObjectId(id)})
}

export default {creatUser, getUser, ObjectId}