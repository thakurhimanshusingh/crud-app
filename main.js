import express from 'express';
const app = express();
const port = 3000;
import route from './routes/routes.js';
import path from 'path'
import connectDB from './connectDB/connectDB.js';
import bodyParser from 'body-parser';
// database conection
connectDB();
//body paser
app.use(bodyParser.urlencoded({extended:false}));
// static file
app.use(express.static(path.join(process.cwd(),'public')))
// setup Ejs file
app.set('view engine', 'ejs')
app.set('views', './views')
//routes
app.use('/', route);

app.listen(port, () => {
    console.log(`server running at hhtps://localhost:${port}`)
});