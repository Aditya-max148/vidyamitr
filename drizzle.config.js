/** @type {import ("drizzle-kit").Config} */

export default{
    schema:"./configs/schema.jsx",
    out: "./drizzle",
    dialect:'postgresql',
    dbCredentials:{
        url:'postgresql://neondb_owner:npg_pGz2jADXhJ6v@ep-plain-queen-a8fph9tt-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require',
    }
};