document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  // 添加任务
  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    li.textContent = taskText;

    // 双击删除
    li.addEventListener('dblclick', () => {
      li.remove();
    });

    // 单击切换完成状态
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    taskList.appendChild(li);
    taskInput.value = '';
    taskInput.focus();
  }

  // 回车添加
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });

  // 按钮添加
  addBtn.addEventListener('click', addTask);

  // 初始化：加载本地存储的任务（可选）
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    savedTasks.split('|').forEach(task => {
      if (task) {
        const li = document.createElement('li');
        li.textContent = task;
        li.addEventListener('dblclick', () => li.remove());
        li.addEventListener('click', () => li.classList.toggle('completed'));
        taskList.appendChild(li);
      }
    });
  }

  // 保存到本地存储
  taskList.addEventListener('change', () => {
    const tasks = Array.from(taskList.children).map(li => li.textContent);
    localStorage.setItem('tasks', tasks.join('|'));
  });
});