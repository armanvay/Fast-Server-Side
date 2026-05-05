const http=require("http")
const server =http.createServer((req ,res) =>{
    if(req.url ==="/"){
        res.writeHead(200,{"content-type":"text/plain"})
        res.end("Hello From Node Server")
    }
    else if(req.url ==="/about"){
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("Hello about Server");
    }

})
server.listen(8000,()=>{
    console.log("Server Runing in a 5000 prot")
})