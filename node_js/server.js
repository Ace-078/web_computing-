
const express = require('express')

const app = express()
e
app.get("/", (req, res) =>{
    res.send("<h1>eellow Worllld</h1>")
})

app.listen((5000), () => {
    console.log("Example app on port")
})

// app.listen(5000)