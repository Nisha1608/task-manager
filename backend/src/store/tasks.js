const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tasks.json');

const loadTasks = () => {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading tasks:', error);
  }
  return [];
};

const saveTasks = (tasks) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

const tasks = loadTasks();

module.exports = { tasks, saveTasks };
