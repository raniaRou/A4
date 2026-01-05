const fs = require("fs") ; 
const path = require("path") ; 
// const pathFile= path.resolve("./users.json"); 
const express = require("express");
const app = express();
let port = 3000 ; 



let readUsers  = ()=>{
  const data = JSON.parse(fs.readFileSync("users.json" , {encoding: "utf-8"}))
  return data 
}

let writeUsers = (users)=>{
    fs.writeFileSync( "users.json"  , JSON.stringify(users , null , 2 ))
}



app.use(express.json())

app.get("/users" , (req , res , next)=>{
  

     let users = readUsers()
     return res.status(200).json({
        message : " all data" , 
        users : users
     })
})

app.get("/user/getByName" , (req , res , next)=>{
    let {name} = req.query ; 

    let users = readUsers() ; 

    const userName = users.find((user)=>{
     return    user.name == name 
     
    })

    if(!userName){
        return res.status(404).json({message : " user is not found"})
    }


     return res.status(200).json({
        message : " Done" ,
        user : userName
     })
})


app.get("/user/filter" , ( req , res , next)=>{


 const users = readUsers() ;

 const filterUsers = users.filter((user)=>{
    return user.age >=25  
 })

 if(filterUsers.length > 0){
    return res.status(200).json({
        message : "done" , 
        users : filterUsers
    })
 }

 return res.status(404).json({
    message : " user not found"
 })




})


app.get("/user/:id" , (req , res , next)=>{

    const {id} = req.params ; 
const users = readUsers(); 

const userById = users.find((user)=>{
    return user.id == id
})
if(!userById){
    return res.status(404).json({
        message : "user  id  not found"
    })
}

return res.status(200).json({
    message : "done" , 
    user : userById
})
    

})

app.post("/users" , ( req , res , next)=>{

    const { name , age ,email }= req.body

    if(!name || !email || !age){
        return res.status(400).json(" all data are required")
    }
    let users = readUsers() ; 

    const isUserExist = users.find((user)=>{
    return user.email === email
    })

    if(isUserExist){
        return res.status(409).json(" email already exist")
    }

    users.push({name , age , email})
      writeUsers(users)
    return res.status(201).json({message : " add user " , 
       user : {name , age , email}
    })

  


})


app.patch("/users/:id" , (req , res , next)=>{
let {id}= req.params ;
 let users = readUsers()

 let isIdExist = users.findIndex((user)=>{
     return user.id == id ;  
 })

 if(isIdExist == -1){
    return res.status(400).json({message:" id not found "})
 }

   req.userIndex = isIdExist ; 
    let {userIndex}=  req ; 

    let data =  req.body ; 

     users[userIndex].name = data.name || users[userIndex].name 
          users[userIndex].age = data.age || users[userIndex].age 

    let isEmailExist = users.find((user)=>{
        return user.email == data.email  && user.id != id
    })
    if(isEmailExist){
        return res.status(400).json({message : " email already exist " })
    }
    users[userIndex].email = data.email || users[userIndex].email

    writeUsers(users) ; 
   return  res.status(200).json({
        message : " user update" ,
        user : users[userIndex]

    })












})

app.delete("/users/:id" , (req , res , next)=>{
   let {id}= req.params 
 let users = readUsers()

 let userIndex = users.findIndex((user)=>{
     return user.id == id ;  
 })

 if(userIndex == -1){
    return res.status(400).json({message:" id not found "})
 }
    

   
users.splice(userIndex , 1) ; 
writeUsers(users)

return res.status(200).json({
    message : " user deleted " ,
    users : users

})





})

app.use("/" , (req , res , next)=>{
    return res.status(404).json({message : " not found " })
})
app.listen(port, () => {
    console.log(`server is runing on port ${port}`);

})

