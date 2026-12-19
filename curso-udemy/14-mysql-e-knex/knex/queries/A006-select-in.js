const knex = require('../config/database')

const select = knex('users')
    .select('id', 'first_name')
    .whereIn('id', [10, 15, 20, 25, 30])

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})