import React from "react";

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
}

function App() {
  const p = new Person("Alex Johnson", 30);
  const s = new Student("Emma Watson", 20, "Computer Science");
  const t = new Teacher("Dr. James Wilson", 45, "Mathematics");

  return (
    <div>
      <h2>Person Class Hierarchy</h2>

      <div>
        <h3>{p.name} (Person)</h3>
        <p>Age: {p.age}</p>
        <p>{p.greet()}</p>
      </div>

      <div>
        <h3>{s.name} (Student)</h3>
        <p>Age: {s.age}</p>
        <p>{s.greet()} and I study {s.major}</p>
      </div>

      <div>
        <h3>{t.name} (Teacher)</h3>
        <p>Age: {t.age}</p>
        <p>{t.greet()} and I teach {t.subject}</p>
      </div>
    </div>
  );
}

export default App;