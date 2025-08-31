const {readFileSync,writeFileSync} = require('fs')

//read
const read1 = readFileSync('./content/subfolder/1-test.txt','utf8')
const read2 = readFileSync('./content/subfolder/2-test.txt','utf8')

console.log(read1,read2)

//write

writeFileSync(
    './content/subfolder/3-result.txt',
    `I am the result file and here is the rsult:${read1},${read2}`
)

//append

writeFileSync(
    './content/subfolder/3-result.txt',
    `\ni am result file hahhaha`,
    {flag:'a'}
)