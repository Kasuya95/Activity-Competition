const {DataTypes} = require('sequelize')
const User = require('./user.model')

const Judge = User.init({},
{
    scopes: {
        defaultScope: {
            where: {
                type: "judge",
            }
        }
    }
}, {
    hook: {
        beforeCreate: (judge) => {
            judge.type = "judge";
        }
    }
})



module.export = Judge