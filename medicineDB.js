const medicineDB = {
  fever: {
    medicines:["Paracetamol","Dolo 650"],
    doctor:"General Physician"
  },
  cold: {
    medicines:["Cetirizine","Sinarest"],
    doctor:"ENT Specialist"
  },
  cough: {
    medicines:["Benadryl","Ascoril"],
    doctor:"Chest Specialist"
  }
}; 
function searchMedicine(event) {

  if (event.key === "Enter") {

    let input = document.getElementById("searchInput").value.trim().toLowerCase();

    console.log("Input:", input);
    console.log("DB:", medicineDB);

    // ✅ check database
    if (medicineDB && medicineDB[input]) {

      let data = medicineDB[input];

      alert(
        "Disease: " + input +
        "\nMedicines: " + data.medicines.join(", ") +
        "\nDoctor: " + data.doctor
      );

    } else {

      // fallback card search
      let cards = document.querySelectorAll(".medicine-card");

      cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(input) ? "block" : "none";
      });

    }
  }
}