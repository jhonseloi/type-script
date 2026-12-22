const knex = require('../config/database')

const select = knex('users').whereIn('id', [97, 98])
const update = Promise.all([
    knex('users').where({ id: 97 }).update({
        first_name: 'Pablo',
        last_name: 'Zabaleta',
        email: 'pablo.zabaleta@email.com'
    }),

    knex('users').where({ id: 98 }).update({
        first_name: 'Mike',
        last_name: 'Manolia',
        email: 'mike.manolia@email.com'
    })
])

update.then((data) => {
    console.log(data)

    select.then((data) => {
        console.log(data)
    }).catch((e) => {
        console.log(e.message)
    })
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})