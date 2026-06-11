const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const path = require('path');
const PORT = 3000;

//  connection of database
const db = require('./Databases/db'); 

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors());
app.use(express.json());

app.use('/api/', require('./routes/userRoutes'));
app.use('/api', require('./routes/adminRoutes'));
app.use('/api', require('./routes/regiRoutes'));
app.use('/api', require('./routes/todolistRoutes'));
app.use('/api', require('./routes/rolenperRoutes'));
app.use('/api/project-work', require('./routes/projectRoutes'));

app.use('/api/addition-Chr', require('./routes/additionChrRoutes'));
app.use('/api/discount', require('./routes/discountRoutes'));

app.use('/api/productRound', require('./routes/productRound'));


app.get('/', (req, res) => {
    res.send("Server & DB Running Successfully");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})
