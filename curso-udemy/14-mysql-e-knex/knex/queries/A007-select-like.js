const knex = require('../config/database')

const select = knex('users')
    .select('id', 'first_name')
    .where('first_name', 'like', '%ma%')
    // .where('first_name', 'like', 'ma%')
    // .where('first_name', 'like', '%ma')
    // .where('first_name', 'like', '___')
    // .where('first_name', 'like', 'j_c_b')

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})