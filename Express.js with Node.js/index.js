
import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';

const app = express();
const port = 3000;

//Middleware 
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

//Express Session
app.use(session({
  secret: '3eVpdRYWIPzx/q2f6x0cFm9VPYA+lEDokDHChrHza1k=',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

function logger(req, res, next) {
    console.log("Request Method: " ,req.method);
    console.log("Request URL: ",req.url);
    next();
}

app.use(logger);


app.get('/', (req, res) => {
    res.sendFile('index.html', {root: './public'});
});

app.post('/Login', (req, res) => {
    req.session.email = req.body.email;
    // res.redirect(`/hello?email=${encodeURIComponent(req.body.email)}`); // safe option protect bugs
    // res.redirect(`/hello?email=${email}`);
    res.redirect(`/hello`);
    console.log(req.body);
});

app.get('/hello', (req, res) => {
    console.log(req.session.email);
    res.send(`Hello ${req.session.email}`);
});


app.listen(port,  () => {
    console.log(`Sever is running on port ${port}`);
});