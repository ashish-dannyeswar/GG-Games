const app = require('./app');
require('dotenv').config(); //configure env injection

const PORT = process.env.PORT || 4444;

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});