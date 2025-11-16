const knex = require('knex')
({
    client: 'mysql2',
    connection: {
    host: 'localhost',
    user: 'root',
    password: 'pranav04',
    database: 'Restaurant'
  }
});

module.exports = knex;