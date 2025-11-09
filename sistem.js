const http= require('node:http');


const os = require ('node:os');


const bytestogb = (bytes) => (bytes /1024 /1024 /1024).toFixed(2)

const informaciondelsistema = {
    nombreSo: os.type(),
    versionSo: os.release(),
    arquitectura: os.arch(),
    memoriaTotal: `${bytestogb(os.totalmem())} GB`,
    memoriaLibre: `${bytestogb(os.freemem())} GB`,
    procesadores:os.cpus().length,
    modelodelprocesador: os.cpus()[0].model,
    tiempoActivo: `${(os.uptime()/ 3600).toFixed(2)} horas`,
    nombreHost: os.hostname(),
}

console.info('informacion del sistema:',informaciondelsistema);


const port = 6767;
const generalHTML= () => {  
    return `
    <html>
    <head> <title>general al page </title></head> 
    <body>
    <h1> Informacion del sistema </h1>
    <li> Informacion del sistema ${informaciondelsistema.arquitectura} </li> 
    <li> Informacion del sistema ${informaciondelsistema.memoriaTotal} </li> 
    <li> Informacion del sistema ${informaciondelsistema.memoriaLibre} </li> 
    <li> Informacion del sistema ${informaciondelsistema.procesadores} </li> 
    <li> Informacion del sistema ${informaciondelsistema.modelodelprocesador} </li> 
    <li> Informacion del sistema ${informaciondelsistema.tiempoActivo} </li> 
    <li> Informacion del sistema ${informaciondelsistema.nombreHost} </li> 
    <p>This is a general page accessible to all users.</p>
    </body>


    </html>
    `
}
// create server http para mostrar

const server= http.createServer((req, res) => {
    res.writeHead(200,{'content-type': 'text/html;charset-utf-8'});
    const html=  generalHTML();
    res.end(html);
})
// iniciar servidor
server.listen(port,()=>{
    console.log(`server ruming at http://locahost:${port}/`);
})