// Custom Logger Middleware

import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

function logger(req, res, next) {
    console.log("Request Method: ",req.method);
    console.log("Request URL: ",req.url);
    next();
}

app.use(logger);

app.get('/', (req, res) => {
    res.sendFile('index.html', {root: './public'});
});

app.post('/Login', (req, res) => {
    console.log(req.body);
    res.send("Hello " + req.body.email);
});
app.listen(port,  () => {
    console.log(`Sever is running on port ${port}`);
})