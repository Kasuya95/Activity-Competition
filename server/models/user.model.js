const { DataTypes } = require('sequelize')
const sequelize = require('./db')
const becrypt = require('bcryptjs');

const User = sequelize.define("user", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    //Teacher Attribute
    school: {
        type: DataTypes.STRING,
        allowNull: true
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
    },
},{
  hooks: {
    beforeCreate: async (user) => {
      if(user.password){
        const salt = await becrypt.genSalt(10)
        user.password = await becrypt.hash(user.password,salt);
      }
    },
    beforeUpdate: async (user) =>{
      if(user.changed("password")){
         const salt = await becrypt.genSalt(10)
        user.password = await becrypt.hash(user.password.salt);
      }
    }
  }
})

User.sync({ force: false })
  .then(() => {
    console.log("Table created or already existed");
  })
  .catch((error) => {
    console.log("Error creating table", error);
  });
  User.prototype.comparePassword = async function (condidatePassword) {
    return await becrypt.compare(condidatePassword,this.password);
  };

module.exports = User