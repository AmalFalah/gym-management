auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});

document.getElementById("storeForm").addEventListener("submit", async e => {
  e.preventDefault();
  const product = document.getElementById("product").value;
  const price = document.getElementById("price").value;

  await db.collection("store").add({ product, price });
  alert("Product Added!");
  location.reload();
});

async function loadStore() {
  const snapshot = await db.collection("store").get();
  const list = document.getElementById("storeList");
  list.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    list.innerHTML += `<li>${data.product} - $${data.price}</li>`;
  });
}

loadStore();
