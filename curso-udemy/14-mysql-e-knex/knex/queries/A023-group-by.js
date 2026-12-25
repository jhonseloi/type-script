const knex = require('../config/database')

const select = knex('users as u')
    .select('u.first_name')
    .leftJoin('profiles as p', 'u.id', 'p.user_id')
    .count('u.id as total')
    .whereIn('u.id', [20, 40, 60])
    .groupBy('first_name')
    .orderBy('total', 'desc')

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})