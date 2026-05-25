import {Schema, model} from "mongoose";
 const esquemaNissan = new Schema({
NoEmpleado:Number,
Nombre:String,
Sueldo:Number
 })

 const esquemaPapeleria = new Schema({
Producto:String,
Stock:Number,
Precio:Number
 })

 const esquemaMetropolitana = new Schema({
Alumno:String,
Calificacion:Number,
Materia:String
 })

export const TablaNissan = new model("Nissan", esquemaNissan);
export const TablaPapeleria = new model("Papeleria Ghandi", esquemaPapeleria);
export const TablaMetro = new model("Metropolitana", esquemaMetropolitana);