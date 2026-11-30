import fs from "fs";
import http from "http";
import { randomUUID } from "node:crypto";

const server=http.createServer((req,res)=>{
    let write=(msg)=>{
        res.write(JSON.stringify(msg))
        res.end()
    }

    let saveData = (users) => {
        fs.writeFileSync("./data.json", JSON.stringify(users, null, 2   ));
    };
    
    
    let url=req.url
    let method=req.method

    let readData=JSON.parse(fs.readFileSync("./data.json","utf8"))

    if(url=="/user"){
        if(method=="GET"){
            return write(readData)
        }
        if(method=="POST"){
            let data=""
            req.on("data",(chunk)=>{
                data+=chunk
            })
            req.on("end",()=>{
                try {
                    data=JSON.parse(data)
                } catch {
                    res.statusCode=400
                    return write({message:"Invalid JSON"})
                }
                readData=JSON.parse(fs.readFileSync("./data.json", "utf8"))
                let email=data.email
                let userEmail=readData.find((user)=>user.email==email)
                if (userEmail) {
                    return write("user is already exist")
                }
                data.id=randomUUID()
                readData.push(data)
                saveData(readData)
                return write("Data saved successfully")
            })    
        }
    }
    let id = req.url.replace("/user/", "");
    if(url==`/user/${id}`){
        if(method=="GET"){
            let userID=readData.find((user)=>{
                return user.id==id
            })
            if(!userID){
                return write({message:"User ID not found."})
            }
            return write(userID)
        }
        if(method=="PATCH"){
            let data=""
            req.on("data",(chunk)=>{
                data+=chunk
            })
            req.on("end",()=>{
                try {
                    data=JSON.parse(data)
                } catch {
                    res.statusCode=400
                    return write({message:"Invalid JSON"})
                }
                let userID=readData.find((user)=>{
                    return user.id==id
                })
                if(!userID){
                    return write({message:"User ID not found."})
                }

                if(data.name!=undefined){
                    userID.name=data.name
                }
                if(data.age!=undefined){
                    userID.age=data.age
                }
                if(data.email!=undefined){
                    userID.email=data.email
                }

                saveData(readData)
                return write({message:"User updated successfully."})
            })    
        }
        if(method=="DELETE"){
            let userIndex=readData.findIndex((user)=>{
                return user.id==id
            })
            if(userIndex==-1){
                return write({message:"User ID not found."})
            }
            readData=readData.filter((user)=>{
                return user.id!=id
            })
            saveData(readData)
            return write({message:"User deleted successfully."})
        }
    }
          

})


server.listen(3000,()=>{
    console.log("server is running")
})
