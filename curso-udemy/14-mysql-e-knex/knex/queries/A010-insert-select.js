const knex = require('../config/database')

async function insert() {
    const users = await knex('users')
        .select(
            'first_name',
            'id'
        )

    const profiles = users.map((user) => ({
        bio: `Bio de ${user.first_name}`,
        description: `Descrição de ${user.first_name}`,
        user_id: user.id
    }))

    await knex('profiles').insert(profiles)
}

insert().then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})