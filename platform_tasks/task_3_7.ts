enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

type TTodo = {
  todo: string;
  priority: Priority;
};

const user = {
  name: '',
  status: Status.ACTIVE,
  todos: [] as TTodo[],

  changeStatus(newStatus: Status): void {
    this.status = newStatus;
    console.log(`User status changed to ${newStatus}`);
  },

  addTodo(todo: string, priority: Priority = Priority.MEDIUM) {
    this.todos.push({ todo, priority });
    console.log(`Todo added: ${todo} (Priority: ${priority})`);
  },

  displayTodos() {
    console.log(`Todos for ${this.name}:`);
    this.todos.forEach((todo: TTodo) =>
      console.log(`${todo.todo} (Priority: ${todo.priority})`)
    );
  },

  displayActiveTodos() {
    console.log(`Active Todos for ${this.name}:`);
    this.todos
      .filter((todo: TTodo) => todo.priority !== Priority.HIGH)
      .forEach((todo: TTodo) =>
        console.log(`${todo.todo} (Priority: ${todo.priority})`)
      );
  },
};

user.name = 'John';
user.changeStatus(Status.ACTIVE);
user.addTodo('take delivery', Priority.HIGH);
user.addTodo('stocktaking', Priority.HIGH);
user.addTodo('collect the order');
user.addTodo('throw out the trash', Priority.LOW);
user.displayTodos();
user.displayActiveTodos();
user.changeStatus(Status.INACTIVE);
