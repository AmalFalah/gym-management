auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

const membersTable = document.getElementById("membersTable");

document.getElementById("addMemberForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  await db.collection("members").add({ name, email, phone });
  alert("Member Added!");
  location.reload();
});

async function loadMembers() {
  const snapshot = await db.collection("members").get();
  membersTable.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    membersTable.innerHTML += `
      <tr>
        <td>${data.name}</td>
        <td>${data.email}</td>
        <td>${data.phone}</td>
        <td>
          <button onclick="deleteMember('${doc.id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function deleteMember(id) {
  if (confirm("Delete this member?")) {
    await db.collection("members").doc(id).delete();
    loadMembers();
  }
}

loadMembers();
