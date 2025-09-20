import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;
const email = 'aquibkhan7221@gmail.com';
const password = "Secretpassword"

app.use(bodyParser.urlencoded({ extended: true }));                               

app.get('/', (req, res) => {
    res.sendFile('index.html', {root: './public'});
});

app.post('/Login', (req,res) =>{
    if(req.body.email === email && req.body.password === password) {
        res.redirect('/sec')
    }else{
        res.redirect('/')
    }
})

app.get('/Sec', (req, res) => {
    res.sendFile('sec.html', {root: './public'});
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});