import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: '3eVpdRYWIPzx/q2f6x0cFm9VPYA+lEDokDHChrHza1k=',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}))

app.get('/', (req,res) => {
    res.sendFile('index.html', {root: './public'});
});

app.post('/Login', (req,res) => {
    req.session.email = req.body.email;
    res.redirect('/Hello');
});

app.get('/Hello', (req,res) => {
    res.send(`Hello ${req.session.email}`);
});

app.listen(port, () => {
    console.log(`Sever is running on port ${port}`);
});