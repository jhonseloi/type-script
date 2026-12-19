const knex = require('../config/database')

const select = knex('users')
    .select('id', 'first_name')
    .limit(5)
    .offset(5)

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})