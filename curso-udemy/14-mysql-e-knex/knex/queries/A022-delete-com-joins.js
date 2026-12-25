const knex = require('../config/database')

const deleteUsers = knex.transaction(async trx => {
    await trx('profiles')
        .innerJoin('users as u', 'profiles.user_id', 'u.id')
        .where('u.first_name', 'Suki')
        .where('profiles.bio', 'like', '%Suki%')
        .del()

    return trx('users')
        .where('first_name', 'Suki')
        .whereNotExists(function () {
            this.select('*')
                .from('profiles')
                .whereRaw('profiles.user_id = users.id')
        })
        .del()
})

deleteUsers.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})