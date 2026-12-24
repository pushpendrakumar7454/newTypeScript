import {notesSchema} from '../modules/notes.module.js'
import type{InferSchemaType,HydratedDocument} from 'mongoose'


export type Note=InferSchemaType<typeof notesSchema>
export type noteDocument=HydratedDocument<Note>