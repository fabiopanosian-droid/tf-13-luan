import postgres from '../../database/connections/postgres.js'

export default {
    name: 'list-tables',
    description: 'Lista as tabelas do banco de dados',

    async handle() {
        const result = await postgres.query(`
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            AND table_type = 'BASE TABLE'
            ORDER BY table_name
        `)

        for (const row of result.rows) {
            console.log(row.table_name)
        }

        await postgres.close()
    }
}
