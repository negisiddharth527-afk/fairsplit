const express = require('express');  
const app = express();                
const PORT = 3000;                    

app.get('/', (req, res) => {
  res.send('FairSplit server is running');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/about', (req, res) => {
  res.json({ name: 'FairSplit', version: '1.0', developer: 'Siddharth' });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));