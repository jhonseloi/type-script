const knex = require('../config/database')

const select = knex('users')
.count('salary as total_de_assalariados')
    .max('salary as maior_salario')
    .min('salary as menor_salario')
    .sum('salary as montante_salarial')
    .avg('salary as media_salarial')

select.then((data) => {
    console.log(data)
}).catch((e) => {
    console.log(e.message)
}).finally(() => {
    knex.destroy()
})