
import express, { type Request, type Response, type NextFunction } from 'express';
import { error } from 'node:console';
import os from 'node:os';
// import express from 'express';
// import { NextFunction } from 'express-serve-static-core';
// import os, { release } from 'os'
const app = express()

const PORT = Number(process.env.PORT) || 8000;
const Locator = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  const ipInfo = {
    // IP information
    ip: req.ip,
    remoteAddress: req.socket.remoteAddress,
    remoteFamily: req.socket.remoteFamily,
    localAddress: req.socket.localAddress,
    localPort: req.socket.localPort,
    remotePort: req.socket.remotePort,

    // Proxy information
    forwardedFor: req.headers["x-forwarded-for"],
    forwardedHost: req.headers["x-forwarded-host"],
    forwardedProto: req.headers["x-forwarded-proto"],
    realIp: req.headers["x-real-ip"],

    // Request information
    method: req.method,
    url: req.originalUrl,
    protocol: req.protocol,
    hostname: req.hostname,
    secure: req.secure,

    // Client information
    userAgent: req.headers["user-agent"],
    acceptLanguage: req.headers["accept-language"],
    referer: req.headers.referer,
    origin: req.headers.origin,

    // Connection information
    httpVersion: req.httpVersion,
    timestamp: new Date().toISOString()
  };

  console.log("========== CLIENT IP INFORMATION ==========");
  console.log(JSON.stringify(ipInfo, null, 2));

  next();
};

app.get('/get',Locator, (req: Request, res: Response) => {
    res.send("Response from the server")
   
})
app.get('/system',Locator, (req: Request, res: Response) => {
    //Here we will define all of the system configuration
    const totalMemGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
    const freeMemGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
    const Res = {
        Platform: os.platform(),
        Type: os.type(),
        release: os.release(),
        totalmemory: totalMemGB,
        freeMemory: freeMemGB
    }
    res.send(Res)

})
const server=app.listen(8000, '0.0.0.0', () => {
    console.log("Server is started")
})
const shutdown=(signal:string)=>{
    console.log(`${signal} is received,Shutting down the server`)
    server.close((error) => {
    if (error) {
      console.error('Shutdown error:', error);
      process.exitCode = 1;
      return;
    }

    console.log('HTTP server closed.');
  });
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));