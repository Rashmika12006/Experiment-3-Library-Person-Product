class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  intro() {
    return `Hello, my name is ${this.name}.`;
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

function PersonPage() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics")
  ];

 return (
  <div className="page">
    <h1 className="title">Person Class Hierarchy</h1>

    <div className="person-container">
      {people.map((p, i) => (
        <div className="person-card" key={i}>
          <h3 className="person-name">{p.name}</h3>
          <p className="age">Age: {p.age}</p>

          <p className="intro">{p.intro()}</p>

          {p.major && (
            <p className="extra">
              <strong>Major:</strong> {p.major}
            </p>
          )}

          {p.subject && (
            <p className="extra">
              <strong>Teaching:</strong> {p.subject}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);

}

export default PersonPage;
