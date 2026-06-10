const express = require('express')
const path = require('path')

const app = express()
const PORT = 8080

app.use(express.json())

const frontendPath = path.resolve(__dirname, '../frontend/dist')
app.use(express.static(frontendPath))

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
})

app.listen(PORT, () => {
    console.log(`Servidor en puerto: ${PORT}`)
})