// Your Firebase Configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Add Student
function addStudent() {

  let name = document.getElementById("name").value;
  let roll = document.getElementById("roll").value;
  let dept = document.getElementById("dept").value;

  if(name=="" || roll=="" || dept==""){
    alert("Fill all fields");
    return;
  }

  db.collection("students").add({
    name: name,
    roll: roll,
    department: dept
  });

  alert("Student Added");

  displayStudents();
}

// Display Students
function displayStudents(){

  let list = document.getElementById("list");
  list.innerHTML = "";

  db.collection("students").get().then((data)=>{

    data.forEach((doc)=>{

      let student = doc.data();

      let li = document.createElement("li");

      li.innerHTML =
        student.name + " - " +
        student.roll + " - " +
        student.department;

      list.appendChild(li);

    });

  });

}

// Load when page opens
displayStudents();
