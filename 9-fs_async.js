const {readFile,writeFile} = require('fs')

readFile('./content/subfolder/1-test.txt','utf8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const first = result

        readFile('./content/subfolder/2-test.txt','utf8',(err,result)=>{
            if(err){
            console.log(err)
            return
             }
            const second = result

                writeFile('./content/subfolder/3-result.txt',
                    '\nthis is new line',
                    {flag:'a'},
                    (err,res)=>{
                        if(err){
                        console.log(err)
                        return
                    }
                   
            
            }
        )

    })
})