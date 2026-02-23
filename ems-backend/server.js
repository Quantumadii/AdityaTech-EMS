const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'mysql-aditya23-adityashindec-007.g.aivencloud.com',
    user: 'avnadmin',
    password: 'AVNS_YYpuYJRe8VL_t54FhOv', 
    database: 'defaultdb',
    port: 20469, 
    ssl: {
        rejectUnauthorized: false 
    },
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
        if (email === 'admin@tech.com' && password === 'admin123') {
        return res.json({ role: 'admin', email: email });
    }

     const sql = "SELECT * FROM employees WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length > 0) {
            res.json({ role: 'employee', email: result[0].email });
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    });
});

app.get('/api/employees', (req, res) => {
    db.query("SELECT * FROM employees", (err, result) => res.json(result));
});

app.put('/api/update/:id', (req, res) => {
    const { name, address, bloodGroup, designation, age } = req.body;
    const sql = "UPDATE employees SET name=?, address=?, bloodGroup=?, designation=?, age=? WHERE id=?";
    db.query(sql, [name, address, bloodGroup, designation, age, req.params.id], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Update failed" });
        }
        res.json({ message: "Updated Successfully" });
    });
});

app.delete('/api/delete/:id', (req, res) => {
    db.query("DELETE FROM employees WHERE id = ?", [req.params.id], (err) => res.json({ message: "Deleted" }));
});

app.listen(5000, () => console.log("Backend at 5000"));