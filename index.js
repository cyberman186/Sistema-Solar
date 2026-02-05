const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'views/planetas')));
//set EJS as templating engine
app.set('view engine','ejs');

app.get('/',(req,res) => {//reprecenta la ruta
    res.render('planetas/planetas');


})







const server = app.listen(4000,function(){
    console.log('listening to port 4000') 
console.log('hola mundo')
}); 

