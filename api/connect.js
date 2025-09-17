import mysql from "mysql"

export const db = mysql.createConnection({
    host :"localhost",
    user:"root" , 
    password:"bouchra123",
    database:"social"
})