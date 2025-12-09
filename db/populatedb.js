#! /usr/bin/env node
require('dotenv').config()
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ),
  message VARCHAR ( 255 ),
  time TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO messages (username,message) 
VALUES
  ('Bryan','hello,world'),
  ('Odin','hello,world'),
  ('Damon','hello,world');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
