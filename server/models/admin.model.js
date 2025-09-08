const {DataTypes} = require('sequelize')
const User = require('./user.model')

const Admin = User.init({},
  {
    scopes: {
        defaultScope: {
            where: {
                type: "admin",
            }
        }
    }
}, {
    hook: {
        beforeCreate: (admin) => {
            admin.type = "admin";
        }
    }
})



module.export = Admin