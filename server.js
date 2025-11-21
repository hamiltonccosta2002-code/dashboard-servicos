// improved minimal server
const express=require('express');const http=require('http');const {Server}=require('socket.io');
const cors=require('cors');const fs=require('fs');const path=require('path');const bodyParser=require('body-parser');
const app=express();const server=http.createServer(app);const io=new Server(server,{cors:{origin:"*"}});
app.use(cors());app.use(bodyParser.json());app.use(express.static(path.join(__dirname,'public')));
const dbPath=path.join(__dirname,'data','db.json');
if(!fs.existsSync(dbPath))fs.writeFileSync(dbPath,JSON.stringify({employees:[],services:[]},null,2));
const read=()=>JSON.parse(fs.readFileSync(dbPath));const write=d=>fs.writeFileSync(dbPath,JSON.stringify(d,null,2));
app.get('/api/employees',(req,res)=>res.json(read().employees));
app.get('/api/services',(req,res)=>res.json(read().services));
app.post('/api/services',(req,res)=>{let db=read();db.services.push(req.body);write(db);io.emit('update');res.json({ok:true});});
io.on('connection',()=>{});server.listen(3000);