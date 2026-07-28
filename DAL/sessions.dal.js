import { ObjectId } from 'mongodb'
import client from '../db/supaBaseConnection.js'

async function getSession(id) {
    return client.from("sessions").select().eq("id", id)
}

async function updateSession(id,update) {
    return client.from("sessions").update(update).eq("id", id)
}
export default {updateSession, getSession, ObjectId}

