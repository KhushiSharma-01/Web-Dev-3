// const cities = require('./data/mydata');
// console.log(cities);
//import chalk from 'chalk';
// const chalk =require("chalk");
// console.log(chalk.blue('HELLO'));

// const os = require('os');
// const userInfo = os.userInfo();
// const platform = os.platform();
// const architecture = os.arch();
// const uptime = os.uptime();
// console.log(userInfo);
// console.log(platform);
// console.log(architecture);
// console.log(uptime);

// const fs = require('fs');
// fs.writeFilesync('data/data.txt', 'data.txt');

// const path = require('path');
// const filePath = path.join(__dirname, 'data', 'data.txt');
// console.log(filePath);

// const process = require('process');
// console.log(process.argv[2]);

require('dotenv').config();
console.log('PORT', process.env.port);