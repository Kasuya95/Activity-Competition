const { DataTypes } = require("sequelize");
const sequelize = require("./db")

const VerificationToken = sequelize.define("verificationToken",{
    id:{
        type:DataTypes.INTEGER,
        allowNull : false,
        primaryKey: true
    },
    token:{
        type:DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull: false,
        references:{
            model:'User',
            key:'id'
        }
    },
    expiresAt:{
        type:DataTypes.STRING,
        allowNull: false
    }
})

module.export = VerificationToken