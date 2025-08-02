const students = [
      {
        name: "Ali Khan",
        age: 23,
        course: "Computer Science",
        email: "ali.khan@example.com",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      {
        name: "Sara Ahmed",
        age: 22,
        course: "Business Administration",
        email: "sara.ahmed@example.com",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
      }
    ];

    const container = document.getElementById("cardContainer");

    function createCard(student) {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${student.image}" alt="${student.name}">
        <h3>${student.name}</h3>
        <p><strong>Age:</strong> ${student.age}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Email:</strong> ${student.email}</p>
      `;
      container.appendChild(card);
    }

    //  cards//
    students.forEach(createCard);

    //  submission //
    document.getElementById("studentForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const newStudent = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value,
        image: document.getElementById("image").value
      };

      createCard(newStudent);
      this.reset(); 
    });