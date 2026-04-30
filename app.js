const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Seja bem vindo ao nosso site!")
})

app.get("/artigos/:id/:data", (req, res) => {
    if (req.params.id == "1" && req.params.data == "22-03-2010") {
        res.send("Parametro 1 com data 22/03/2010...")
    } else {
        res.send("Outro...")
    }
})

app.get("/contato", (req, res) => {
    res.send("Deixe seu contato!")
})

app.listen(8081, () => {
    console.log("Servidor rodando!")
})