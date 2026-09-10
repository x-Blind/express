import pool from './dbconfig.js'
/*=============================== REGISTER =============================== */
async function register(customerName,password,email){
    try {
        let hashedpassword = await bcrypt.hash(password,12)
        await pool.query(`INSERT INTO customers (customerName , password, email) VALUES (?,?,?)`,[customerName,hashedpassword,email])
    } catch (error) {
        return false;
    }
    return true;
}
/*=============================== LOGIN =============================== */
async function login(email,password){
    try{
        let [rows,columns] =  await pool.query(`SELECT * FROM customers WHERE email=?`,[email])
        const user = rows[0] //{id:1,customerName:babe,password:####, refreshToken:$$$}
        //If FOUND USER 
        if(user){
            let result = await bcrypt.compare(password,user.password) 
            if(result){
                return [true,user];
            }
            else{
                throw new Error("Invalid Password");
            }
        }//IF NOT FOUND USER
        else{
            throw new Error("Invalid Email")
        }
    }//IF ERROR
    catch(error){
        return [false,error]
    }
}
/*=============================== ADD REFRESH TOKEN =============================== */
async function addRefreshToken(email,refreshToken){
    await pool.query(`UPDATE customers SET refreshToken = ? WHERE email = ?`, [refreshToken,email])
}
/*=============================== GET REFRESH TOKEN =============================== */
async function getRefreshToken(email){
    try{
        let [rows,columns] =  await pool.query('SELECT refreshToken FROM customers WHERE email = ?', [email])
        if(rows[0]['refreshToken'] == null)  return false;
        return rows[0]['refreshToken']
    }
    catch(error){
        return false;
    }
}
/*=============================== DELETE REFRESH TOKEN =============================== */
async function deleteRefreshToken(email,refreshToken){
    await pool.query(
        'UPDATE customers SET refreshToken = NULL WHERE refreshToken = ? AND email = ?'
        ,[refreshToken,email])
}
/*=============================== REST PASSWORD =============================== */
async function resetPassword(email,newpassword){
    let hashedpassword = await bcrypt.hash(newpassword,12)
    await pool.query(`UPDATE customers SET password = ? WHERE email = ?`,[hashedpassword,email])
}

/*=============================== GET ALL CUSTOMERS =============================== */
async function getAllCustomers(){
    let [rows,columns]= await pool.query(`SELECT * FROM customers`)
    return rows
}
export {register,login,addRefreshToken,deleteRefreshToken,resetPassword,getRefreshToken,getAllCustomers}


