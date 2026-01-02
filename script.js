// const interval = setInterval(() => console.log("setInterval"), [1000]);

// setTimeout(() => {
//     clearInterval(interval);
//     console.log("clearInterval");
// }, [5000]);

// // console.log(global);
// console.log(__filename);
// console.log(__dirname);

// const path = require("path");
// console.log(path.basename(__filename));
// console.log(path.extname(__filename));
// console.log(path.dirname(__filename));
// console.log(path.parse(__filename));
// console.log(path.parse(__filename).ext);
// console.log(path.join(__dirname, "api", "script.js"));


// const path = require('path');
// const fs = require('fs');
// const { log } = require('console');
// console.log(fs);

// fs.writeFile(path.join(__dirname, "/api","api.txt"), "user name : shah", (error)=>{
//   if (error) throw error;

// })

// fs.appendFile(path.join(__dirname, "/api","api.txt"), "\nuser name : shah", (error)=>{
//   if (error) throw error;

// })

// fs.readFile(path.join(__dirname, "/api","api.txt"), "utf-8" , (error,data)=>{
//   if (error) throw error;
//   log(data);
// })

const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("event", (data) => {
  console.log(data.text);
});

eventEmitter.emit("event", { text: "hello world" });

