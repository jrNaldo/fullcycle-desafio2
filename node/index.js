
const mysql = require('mysql2');
const express = require('express');

const nome = "Naldo";
const app = express();
const port = 3000;

const dbConfig = {
  host: 'db',
  user: 'user',
  password: 'senha',
  database: 'db',
  port: 3306
};

let connection;

function connectWithRetry() {
  connection = mysql.createConnection(dbConfig);

  connection.connect((error) => {
    if (error) {
      console.error('Erro ao conectar ao MySQL:', error.message);
      console.log('Tentando novamente em 5 segundos...');

      connection.destroy();

      setTimeout(connectWithRetry, 5000);
      return;
    }

    console.log('Conectado ao MySQL!');

    connection.query(`
      CREATE TABLE IF NOT EXISTS people (
        id INT AUTO_INCREMENT NOT NULL,
        name VARCHAR(255) NOT NULL,
        PRIMARY KEY (id)
      )
    `, (error) => {
      if (error) {
        console.error('Erro ao criar tabela:', error);
        connection.destroy();
        return;
      }

      console.log('Tabela people pronta!');

      app.listen(port, () => {
        console.log(`App iniciado na porta ${port}`);
      });
    });
  });
}

app.get('/', (req, res) => {
  connection.query(
    'INSERT INTO people (name) VALUES (?)',
    [nome],
    (error) => {
      if (error) {
        console.error('Erro ao inserir nome:', error);
        return res.status(500).send('Erro ao inserir nome');
      }

      connection.query('SELECT * FROM people', (error, rows) => {
        if (error) {
          console.error('Erro ao consultar pessoas:', error);
          return res.status(500).send('Erro ao consultar pessoas');
        }

        const lista = rows.map((row) => {
          return `<li>${row.name}</li>`;
        });

        const html = lista.join('');

        res.send(`
          <h1>Full Cycle Rocks!</h1>
          <ul>
            ${html}
          </ul>
        `);
      });
    }
  );
});

connectWithRetry();
