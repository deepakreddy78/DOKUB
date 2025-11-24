const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('hell from node js app runing on the kubernetes cluster');
});


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});




