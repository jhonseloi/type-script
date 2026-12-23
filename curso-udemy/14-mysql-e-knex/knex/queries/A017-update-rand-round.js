const knex = require('../config/database')

const update = knex('users').update({
    salary: knex.raw('ROUND(RAND() * ??, ??)', [10000, 2])
})

update.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})