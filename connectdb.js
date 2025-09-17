const { Sequelize } =require('sequelize');
const sequelize = new Sequelize('project', 'root', 'password',
    {
        host: 'localhost',
        dialect: 'mysql',
    }
);
const connectdb=async() =>
{
    await sequelize.authenticate()
    .then(async () =>
    {
        await sequelize.sync({alter:true});
        console.log("connection to db and sync succeed");
    })
    .catch((err) =>
    {
       console.log("error while connecting db");
    })
};
module.exports = {
    sequelize:sequelize,
     connectdb : connectdb
};