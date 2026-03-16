const express = require("express");
const os = require("os");

const app = express();
const port = 3000;

app.get("/", (req, res) => {

    const hostname = os.hostname();
    const time = new Date().toLocaleString();

    res.send(`
        <html>
        <head>
            <title>AWS Auto Scaling Demo</title>
            <style>
                body{
                    font-family: Arial;
                    text-align:center;
                    margin-top:100px;
                    background:#111;
                    color:white;
                }
                .box{
                    padding:30px;
                    border-radius:10px;
                    background:#222;
                    display:inline-block;
                }
            </style>
        </head>
        <body>

            <div class="box">
                <h1>AWS Auto Scaling Demo</h1>
                <h2>Served From Instance</h2>
                <h3>${hostname}</h3>
                <p>Server Time: ${time}</p>
            </div>

        </body>
        </html>
    `);

});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});