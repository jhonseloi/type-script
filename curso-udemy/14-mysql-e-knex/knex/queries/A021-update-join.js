const knex = require('../config/database')

const update = knex('profiles as p')
    .innerJoin('users as u', 'u.id', 'p.user_id')
    .update({
        bio: knex.raw('CONCAT(p.bio, " (atualizado)")')
    })
    .where({
        'u.first_name': 'Katelyn'
    })

update.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})