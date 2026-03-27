const express = require('express');
const app = express();

require('./src/database');

app.use(express.json());
app.use('/api/auth', require('./src/routes/auth.routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});