auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

async function exportReport() {
  const snapshot = await db.collection("bills").get();
  let csv = "Member ID,Amount,Date\n";
  snapshot.forEach(doc => {
    const data = doc.data();
    csv += `${data.memberId},${data.amount},${data.date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "report.csv";
  a.click();
}
