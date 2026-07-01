const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/simpan-data', (req, res) => {
  const { paket, username, password, waktu } = req.body;

  const teks = `
====================================
Waktu: ${waktu}
Paket: ${paket} Robax
Username: ${username}
Password: ${password}
====================================
`;

  fs.appendFile('data_login.txt', teks, (err) => {
    if (err) return res.status(500).send('Gagal simpan');
    res.send('OK');
  });
});

app.listen(PORT, () => console.log(`Server nyala di port ${PORT}`));
