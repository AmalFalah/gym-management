auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

document.getElementById("billForm").addEventListener("submit", async e => {
  e.preventDefault();
  const memberId = document.getElementById("memberId").value;
  const amount = document.getElementById("amount").value;
  const date = new Date().toISOString();

  await db.collection("bills").add({ memberId, amount, date });
  alert("Bill Generated!");
  location.reload();
});

async function loadBills() {
  const snapshot = await db.collection("bills").get();
  const billsTable = document.getElementById("billsTable");
  billsTable.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    billsTable.innerHTML += `
      <tr>
        <td>${data.memberId}</td>
        <td>${data.amount}</td>
        <td>${data.date}</td>
      </tr>
    `;
  });
}

loadBills();
