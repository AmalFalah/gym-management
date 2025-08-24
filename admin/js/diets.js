auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

document.getElementById("dietForm").addEventListener("submit", async e => {
  e.preventDefault();
  const memberId = document.getElementById("memberId").value;
  const plan = document.getElementById("plan").value;

  await db.collection("diets").add({ memberId, plan });
  alert("Diet Plan Assigned!");
  location.reload();
});

async function loadDiets() {
  const snapshot = await db.collection("diets").get();
  const list = document.getElementById("dietList");
  list.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    list.innerHTML += `<li><b>${data.memberId}</b>: ${data.plan}</li>`;
  });
}

loadDiets();
