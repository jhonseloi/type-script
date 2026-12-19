const knex = require('../config/database')

const select = knex('users')
    .select('id', 'first_name')
    .whereBetween('id', [100, 105])

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})