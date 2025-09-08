const sequelize = require('./db')
const Sequelize = require('sequelize')
const Activity = require('./activity.model')
const User = require('./user.model')
const Judge = require('./judge.model')
const Teacher = require('./teacher.model')
const Admin = require('./admin.model')
const VerificationToken = require('./verificationToken.model')
const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = User
db.Activity = Activity
db.Admin = Admin
db.Judge = Judge
db.Teacher = Teacher
db.VerificationToken = VerificationToken

// association
db.VerificationToken.belongsTo(db.User,{foreignKey: "userId"})

db.Role.belongsToMany(db.User, {
    through: "user_roles"
})

module.exports = db