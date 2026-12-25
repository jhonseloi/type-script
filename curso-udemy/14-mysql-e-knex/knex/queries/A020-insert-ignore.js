const knex = require('../config/database')

const insert = knex(
    knex.raw('users_roles (user_id, role_id)')
)
    .insert(qb => {
        qb.select('id').from('users').select(qb => {
            qb.select('id')
                .from('roles')
                .orderByRaw('rand()')
                .limit(1)
        })
    })
    .onConflict(['user_id', 'role_id'])
    .ignore()

insert.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})