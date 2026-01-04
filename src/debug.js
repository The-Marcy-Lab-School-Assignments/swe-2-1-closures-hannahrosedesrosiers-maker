// Oops! This factory function exposes the students array.
// Can you make it private using closure?

const createCourse = (topic, instructor) => {
  let students = []
  return {
    topic,
    instructor,
    addStudent(name) {
      students.push(name);
    },
    removeStudent(name) {
      const index = students.indexOf(name)
      if (index !== -1) { 
        students.splice(index, 1)
        return true
      }
      return false
     
    },
    getStudents() {
      return [...students];
    },
  };
};

module.exports = {
  createCourse,
};
