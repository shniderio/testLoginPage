const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3001;

app.use(express.urlencoded({extended: true}))

app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('login here')
});

app.get('/login', (req, res) =>{
    res.send(`<form action='/login' method='POST'> Name: <input name='name'/> <button type='submit'>Submit</button> </form>`)
})

app.post('/login', (req, res) => {
    const {name} = req.body;

    res.cookie('name', name, {
        sameSite: 'strict',
        maxAge: 900000,
    })

    res.send(`Cookies: ${name}`)
});

app.get('/hello', (req, res) => {
    const {name} = req.cookies;
    if(name){
        return res.send(`Welcome ${name}!`)
    }
    res.status(401).send('No Cookies')
})

const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})

