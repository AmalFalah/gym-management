auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

document.getElementById("feeForm").addEventListener("submit", async e => {
  e.preventDefault();
  const memberId = document.getElementById("memberId").value;
  const packageType = document.getElementById("package").value;
  const amount = document.getElementById("amount").value;

  await db.collection("feePackages").add({ memberId, packageType, amount });
  alert("Fee Package Assigned!");
  location.reload();
});

async function loadFees() {
  const snapshot = await db.collection("feePackages").get();
  const table = document.getElementById("feeTable");
  table.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    table.innerHTML += `
      <tr>
        <td>${data.memberId}</td>
        <td>${data.packageType}</td>
        <td>${data.amount}</td>
      </tr>
    `;
  });
}

loadFees();
