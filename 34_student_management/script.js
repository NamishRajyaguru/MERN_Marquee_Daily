const students = [];

const navHome = document.getElementById('nav-home');
const navForm = document.getElementById('nav-form');
const navStudents = document.getElementById('nav-students');

const homeSection = document.getElementById('home-section');
const formSection = document.getElementById('form-section');
const studentsSection = document.getElementById('students-section');

const studentForm = document.getElementById('student-form');
const studentsContainer = document.getElementById('students-container');

navHome.addEventListener('click', () => {
  showSection(navHome, homeSection);
});

navForm.addEventListener('click', () => {
  showSection(navForm, formSection);
});

navStudents.addEventListener('click', () => {
  showSection(navStudents, studentsSection);
});

function showSection(activeBtn, activeSection) {
  navHome.classList.remove('active');
  navForm.classList.remove('active');
  navStudents.classList.remove('active');

  homeSection.classList.remove('active');
  formSection.classList.remove('active');
  studentsSection.classList.remove('active');

  activeBtn.classList.add('active');
  activeSection.classList.add('active');
}

studentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const course = document.getElementById('course').value;
  const age = document.getElementById('age').value;

  const studentObj = {
    name: name,
    email: email,
    course: course,
    age: age
  };

  students.push(studentObj);

  studentForm.reset();

  renderCards();

  showSection(navStudents, studentsSection);
});

function renderCards() {
  studentsContainer.innerHTML = '';

  students.forEach((student) => {
    const card = document.createElement('div');

    card.classList.add('card');

    card.innerHTML = `
      <h3>${student.name}</h3>
      <p><strong>Email:</strong> ${student.email}</p>
      <p><strong>Course:</strong> ${student.course}</p>
      <p><strong>Age:</strong> ${student.age}</p>
    `;

    studentsContainer.appendChild(card);
  });
}
