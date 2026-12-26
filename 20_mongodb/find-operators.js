db.student.find({
    age:{
        $gte:18
    }
})

db.students.find({
    age:{
        $in:[18,21]
    }
})

db.students