const makeIdFunc = () => {
  let id = 0
  
  return () => { 
    id += 1
    return id
  }

};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0
  
  return (guess) => { 
    if (attempts >= 3) { 
      return 'Account locked'
    }

    if (guess === correctPassword) { 
      return true
    }
    attempts += 1
    return false
  }
};

const makeMultiplier = (multiplier) => {
  return (nums) => { 
    return nums.map((num) => num * multiplier)
  }

};

const makeFilterByLength = (length) => {
  return (strings) => { 
    return strings.filter((str) => str.length <= length)
  }

};

const makeGradeTracker = () => {
  const grades = []

  return {
    addGrade(grade) { 
      if (grade < 0 || grade > 100) { 
        return false
      } 
      grades.push(grade)
      return true
    },
    getAverage() { 
      if (grades.length === 0) { 
        return 0
      }
      const sum = grades.reduce((total, g) => total + g, 0)
      return sum/ grades.length
    }
  }

};

const makeShoppingList = () => {
  const items = []

  return {
    getItems() { 
      return [...items]
    },
    addItem(item) { 
      items.push(item)
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length
    },
    removeItem(item) { 
      const index = items.indexOf(item)
      if (index === -1) { 
        console.log(`${item} not found.`)
        return false
      }
      items.splice(index, 1)
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
      return true
    }
  }

};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
