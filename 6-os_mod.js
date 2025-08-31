const { log } = require('console')
const os = require('os')
console.log(os.userInfo());

const osinfo = {
    name:os.type(),
    release:os.release(),
    totalmemory:os.totalmem(),
    remainingmemory:os.freemem(),
    uptime:os.uptime(),
}

console.log(osinfo)