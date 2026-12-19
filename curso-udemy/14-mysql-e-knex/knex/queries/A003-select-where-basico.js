const knex = require('../config/database')

const select = knex('users').select('id', 'first_name')
    .where({ id: 1 })
    .andWhere({ first_name: 'Cleiton'})
    .orWhere({ id: 2})

console.log(select.toString())

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log('ERRO:', e.message)
}).finally(() => {
    knex.destroy()
})