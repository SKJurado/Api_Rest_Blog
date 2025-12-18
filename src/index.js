//Packages
const express= require('express');
const app= express();

//Middleweas
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//Routes
app.use(require('../routes/index'))

//Service Execution
app.listen(3000);
console.log("server running in: http://localhost:3000")


























