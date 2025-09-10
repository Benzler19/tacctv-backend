module.exports = {
    development: {
        // username: "root",
        // password: "",
        // database: "ta_cctv",
        // host: "127.0.0.1",
        // dialect: "mysql"

        username: "postgres",
        password: "tadev",
        database: "cim_dev",
        host: "183.88.214.11",
        dialect: "postgres",
   
    },
    test: {
        // username: "root",
        // password: "",
        // database: "ta_cctv",
        // host: "127.0.0.1",
        // dialect: "mysql"
        username: "tadev",
        password: "admindev",
        database: "cim_dev",
        host: "183.88.214.11",
        dialect: "postgres",
    }
}

//         username: "tadeviot",
//         password: "admindev",
//         database: "cim_dev",
//         host: "183.88.214.11",
//         dialect: "postgres"
