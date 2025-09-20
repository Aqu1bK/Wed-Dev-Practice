import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';

const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended: true}));
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

app.get('/', (req,res) => {
    res.render ('index.ejs');
});

app.post('/submit', (req,res) => {
    const nameLength = (req.body.fname).length + (req.body.lname).length;
    console.log(nameLength);
    // res.redirect('/',{nameLength:nameLength});
    res.render('index.ejs',{nameLength:nameLength});
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});