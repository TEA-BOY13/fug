const students = [
  {
    id: "U21/CPS/1012",
    jamb: "12345678",
    name: "Lawan Adamu Muhammad"
  },
  {
    id: "U21/CPS/001",
    jamb: "20235678901",
    name: "Abubakar Musa"
  },
  {
    id: "U21/CPS/002",
    jamb: "20235678902",
    name: "Fatima Ali"
  }
];

window.onload = () => {
  const session = JSON.parse(localStorage.getItem("student"));
  if (session) {
    window.location.href = "dashboard.html";
  }
};

function login() {
  const id = document.getElementById("studentId").value.trim();
  const jamb = document.getElementById("jambNumber").value.trim();
  const student = students.find(s => s.id === id && s.jamb === jamb);

  if (!id || !jamb) {
    Swal.fire('Missing info', 'Please enter your ID number and JAMB number.', 'warning');
    return;
  }

  if (student) {
    localStorage.setItem("student", JSON.stringify(student));
    Swal.fire('Welcome', `Hello ${student.name}, you are now signed in.`, 'success').then(() => {
      window.location.href = "dashboard.html";
    });
  } else {
    Swal.fire('Login failed', 'Invalid ID or JAMB number. Please try again.', 'error');
  }
}
