const knex = require('../config/database')

const data = [
    {
        first_name: 'Ramon',
        last_name: 'Santos',
        email: 'ramon.s@email.com',
        password_hash: 'YETBAORYED',
        salary: Math.round(Math.random() * 10000)
    },
    {
        first_name: 'Ana',
        last_name: 'Maria',
        email: 'anamaria@email.com',
        password_hash: 'RORURYDSB',
        salary: Math.round(Math.random() * 10000)
    }
]

const insert = knex('users').insert(data)

console.log(insert.toString())
console.log(insert.toSQL().toNative())

insert.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log('ERRO:', e.message)
}).finally(() => {
    knex.destroy()
})