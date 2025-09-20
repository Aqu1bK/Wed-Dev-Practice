import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true,
}));

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.post('/submit', (req,res) => {
    req.session.fname = req.body.fname;
    req.session.lname = req.body.lname;
    console.log(req.body);
    res.redirect('/bandname');
})

app.get('/bandname',(req,res) => {
    const bandname = req.session.fname + req.session.lname;
    res.send(`<h1>${bandname}</h1>`)
})
app.listen(port, () =>{
    console.log(`Sever is running on port ${port}`);
});