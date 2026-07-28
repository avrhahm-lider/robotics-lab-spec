import { ObjectId } from 'mongodb'
import client from '../db/supaBaseConnection.js'

async function getSession(id) {
    return client.from("sessions").select().eq("id", id)
}
export default {getSession, ObjectId}
