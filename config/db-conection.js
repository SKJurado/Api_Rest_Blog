const pgPromise=require('pg-promise');
const config={
    host:'localhost',
    port: '5432',
    database: 'RedesSociales',
    user: 'postgres',
    password: '123',
};
const pgp=pgPromise({});
const db=pgp (config)
exports.db=db