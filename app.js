document.getElementById("reservationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const destination = document.getElementById("destination").value.trim();
  const depart = document.getElementById("depart").value;
  const retour = document.getElementById("retour").value;
  const transport = document.getElementById("transport").value;
  const classe = document.getElementById("classe").value;
  const passagers = document.getElementById("passagers").value;
  const email = document.getElementById("email").value.trim();

  if (!destination || !depart || !transport || !classe || !passagers || !email) {
    alert("Veuillez remplir tous les champs obligatoires.");
    return;
  }

  const confirmationMessage = `
    ✅ Réservation confirmée pour ${passagers} passager(s) vers ${destination} en ${transport} (${classe}) le ${depart}.
    ${retour ? "Retour prévu le " + retour + "." : ""}
    📧 Confirmation envoyée à : ${email}
  `;

  document.getElementById("confirmation").innerText = confirmationMessage;
});
