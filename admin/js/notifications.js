document.addEventListener("DOMContentLoaded", () => {
  const notifyForm = document.getElementById("notifyForm");
  const notificationList = document.getElementById("notificationList");
  const db = firebase.firestore();

  // Send notification
  notifyForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const memberId = document.getElementById("memberId").value.trim();
    const title = document.getElementById("title").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!memberId || !title || !message) {
      alert("Please fill all fields");
      return;
    }

    try {
      await db.collection("notifications").add({
        memberId: memberId, // Enter specific member ID manually
        title: title,
        message: message,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        status: "unread"
      });

      alert(`Notification sent to ${memberId}!`);
      notifyForm.reset();
      loadNotifications(); // Refresh notification list
    } catch (err) {
      console.error(err);
      alert("Failed to send notification");
    }
  });

  // Load all notifications (optional)
  async function loadNotifications() {
    const snapshot = await db.collection("notifications")
      .orderBy("timestamp", "desc")
      .get();

    notificationList.innerHTML = "";
    snapshot.forEach(doc => {
      const n = doc.data();
      const ts = n.timestamp?.toDate?.() || "";
      notificationList.innerHTML += `<li><strong>${n.title}</strong> (To: ${n.memberId}): ${n.message} <br><small>${ts}</small></li>`;
    });
  }

  loadNotifications();
});
