// const { fstat } = require('fs');
// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req, res) => {
//     console.log('Request baru Client');
//     console.log('host', req.headers.host);
//     console.log('path', req.url);
//     console.log('method', req.method);
 
//     // res.setHeader('Content-Type', 'text/html');
//     // res.write('<h1>Test Teman Koding</h1>');
//     // res.write('<h2>Hello Teman Ngoding</h2>');

//     let path = `./View/`;
//     switch (req.url) {
//         case '/':
//             path += 'index.html';
//             res.statusCode = 200;
//             break;
//         case '/about':
//             path += 'about.html';
//             res.statusCode = 200;
//             break;
//         case '/contact':
//             path += 'contact.html';
//             res.statusCode = 200;
//             break;
//         default:
//             path += '404.html';
//             res.statusCode = 404;
//             break;
//     }

//     fs.readFile(path, 'utf8', (err, data) => {
//         if (err) {
//             console.log(err);
//         } else {
//             res.setHeader('Content-Type', 'text/html');
//             res.write(data);
//             res.end();
//         }
//     });
// });

// server.listen(3000);

const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.sendFile('./View/index.html', { root: __dirname });
});

app.get('/about', (req, res) => {
    res.sendFile('./View/about.html', { root: __dirname });
});
app.get('/contact', (req, res) => {
    res.sendFile('./View/contact.html', { root: __dirname });
});
app.use( (req, res) => {
    res.status(404).sendFile('./View/404.html', { root: __dirname });
});

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
});
