//Importation d'une module express
const express = require('express');
// Declaration de l'app express
const app = express();
app.get('/', (req, res) => {
    res.send("<h1>Hello world</h1>");
});
app.get('/direBj', (req, res) => {
    res.send("<p>Bonjour, je suis route 2</p>");
});
app.get('/listeClient', (req, res) => {
    let clients = [
        {nom: "Bousso", prenom: "Aicha", telephone: "773454556"},
        {nom: "Tall", prenom: "Coumba", telephone: "773421223"},
        {nom: "Diop", prenom: "Aida", telephone: "773756550"},
    ];
    res.json(clients);
});
app.get('/genererqr', async (req, res) => {
    const url = "req.query.lien";
    let qrimage = await qrcode.toDataURL(url);
    res.send(`<img src="${qrimage}"/>`);
});
// Demarer le server
app.listen(3000, () =>{
    console.log("Serveur demarer sur le port 3000");
});