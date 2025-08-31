const http = require('http')

const server = http.createServer((req,res)=>{


        console.log(req)
        if(req.url==='/'){
            res.end('Welcome to homepage')
        }
        else if(req.url==='/profile'){
            res.end('My name is Khubaib')
        }
        else{
            res.end(` <h1>Ooops!</h1>
                <p>The page you are looking for can't be found</p>
                <a href="/">Back to homepage</a>`)
        }
})

server.listen(5000)