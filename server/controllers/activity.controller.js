const Activity = require('../models/activity.model.js')
const activityController = {}

activityController.create = async (req, res) => {
    try{
        const {name, description, type, level, team_size, date, location, reg_open, reg_close, contact_name, contact_phone, contact_email, status} = req.body

        if (!name || !description || !type || !level || !team_size || !date || !location || !reg_open || !reg_close || !contact_name || !contact_phone || !contact_email || !status) {
            return res.status(400).json({ message: 'please provide all required fields'})
        }

        await Activity.findOne({ where: { name: name }}).then((activity) => {
            if(activity) {
                return res.stauts(400).send({ message: 'activity already existed!'})
            }

            const newActivity = { name, description, type, level, team_size, date, location, reg_open, reg_close, contact_name, contact_phone, contact_email, status }

            Activity.create(newActivity).then((data) => {
                res.send(data)
            }).catch((error) => {
                res.status(500).send({ message: error.message || 'Something error while creating the activity'})
            })
        })
    }catch(error){
        console.log("error while creating controller " + error)
        res.status(500).send({ message: error.message || 'Something error while creating the activity'})
    }
}

activityController.getById = async (req, res) => {
    try{
        const id = req.params.id

        await Activity.findByPk(id).then((data) => {
            if(!data){
                return res.status(404).send({ message: 'Activity not found with id ' + id})
            }
            res.send(data)
        }).catch((error) => {
            res.status(500).send({ message: 'Error retrieving activity with id ' + id})
        })
    }catch(error){
        console.log("error while getting activity by id controller " + error)
        res.status(500).send({ message: error.message || 'Something error while getting the activity by id'})
    }
}

activityController.getAll = async (req, res) => {
    try{
        await Activity.findAll().then((data) => {
            res.send(data)
        }).catch((error) => {
            res.status(500).send({ message: error.message || 'Something error while retrieving all activities'})
        })
    }catch(error){
        console.log("error while getting all activity controller " + error)
        res.status(500).send({ message: error.message || 'Something error while getting all the activities'})
    }
}

activityController.updateById = async (req, res) => {
    try{
        const id = req.params.id

        await Activity.findByPk(id).then((activity) => {
            if(!activity){
                return res.status(404).send({ message: 'Activity not found with id ' + id})
            }

            const {name, description, type, level, team_size, date, location, reg_open, reg_close, contact_name, contact_phone, contact_email, status} = req.body

            if (!name || !description || !type || !level || !team_size || !date || !location || !reg_open || !reg_close || !contact_name || !contact_phone || !contact_email || !status) {
                return res.status(400).json({ message: 'please provide all required fields'})
            }

            activity.name = name
            activity.description = description
            activity.type = type
            activity.level = level
            activity.team_size = team_size
            activity.date = date
            activity.location = location
            activity.reg_open = reg_open
            activity.reg_close = reg_close
            activity.contact_name = contact_name
            activity.contact_phone = contact_phone
            activity.contact_email = contact_email
            activity.status = status

            activity.save().then((data) => {
                res.send(data)
            }).catch((error) => {
                res.status(500).send({ message: error.message || 'Something error while updating the activity'})
            })
        }).catch((error) => {
            res.status(500).send({ message: 'Error retrieving activity with id ' + id})
        })
    }catch(error){
        console.log("error while updating activity by id controller " + error)
        res.status(500).send({ message: error.message || 'Something error while updating the activity by id'})
    }
}

activityController.deleteById = async (req, res) => {
    try{
        const id = req.params.id

        await Activity.findByPk(id).then((activity) => {
            if(!activity){
                return res.status(404).send({ message: 'Activity not found with id ' + id})
            }

            activity.destroy().then(() => {
                res.send({ message: 'Activity deleted successfully!'})
            }).catch((error) => {
                res.status(500).send({ message: error.message || 'Something error while deleting the activity'})
            })
        }).catch((error) => {
            res.status(500).send({ message: 'Error retrieving activity with id ' + id})
        })
    }catch(error){
        console.log("error while deleting activity by id controller " + error)
        res.status(500).send({ message: error.message || 'Something error while deleting the activity by id'})
    }
}
activityController.serachactivities = async (req, res) => {
    try{
        const { name, type, level, status } = req.query;
        let whereClause = {};

        if (name) {
            whereClause.name = { [Op.like]: `%${name}%` }; // ใช้ Op.like เพื่อค้นหาชื่อที่มีคำที่ระบุอยู่ในนั้น
        }
        if (type) {
            whereClause.type = type;
        }
        if (level) {
            whereClause.level = level; 
        }
        if (status) {
            whereClause.status = status;
        }

        const activities = await Activity.findAll({ where: whereClause });
        res.send(activities);
    }catch(error){
        console.log("error while searching activities controller " + error)
        res.status(500).send({ message: error.message || 'Something error while searching the activities'})
    }
}


module.exports = activityController