// Open popup
function openPrescriptionPopup(){
  document.getElementById("prescriptionPopup").style.display="flex";
}

// Close popup
function closePrescriptionPopup(){
  document.getElementById("prescriptionPopup").style.display="none";
}

// Redirect
function bookDoctor(){
  window.location.href="doctors.html";
}

// Image preview
document.addEventListener("DOMContentLoaded",()=>{
  const fileInput=document.getElementById("prescriptionFile");
  const preview=document.getElementById("preview");

  fileInput.addEventListener("change",(e)=>{
    const file=e.target.files[0];
    if(file){
      preview.src=URL.createObjectURL(file);
      preview.style.display="block";
    }
  });
});

// OCR + Analysis
function analyzePrescription(){
  const file=document.getElementById("prescriptionFile").files[0];
  const result=document.getElementById("resultBox");

  if(!file){
    alert("Upload prescription first");
    return;
  }

  result.innerHTML="Reading prescription... ⏳";

  Tesseract.recognize(file,'eng')
    .then(({data:{text}})=>{
      result.innerHTML=`<h4>Extracted Text</h4><p>${text}</p>`;
      suggestTreatment(text);
    });
}

// Suggest medicines
function suggestTreatment(text){
  const result=document.getElementById("resultBox");
  text=text.toLowerCase();

  for(let disease in medicineDB){
    if(text.includes(disease)){
      const data=medicineDB[disease];

      result.innerHTML+=`
        <h4>💊 Medicines</h4>
        <ul>${data.medicines.map(m=>`<li>${m}</li>`).join("")}</ul>

        <h4>👨‍⚕️ Doctor</h4>
        <p>${data.doctor}</p>

        <button onclick="bookDoctor()">Book Appointment</button>
      `;
      return;
    }
  }

  result.innerHTML+="<p>No match found</p>";
}
document.getElementById("prescriptionFile").addEventListener("change",(e)=>{
  const file=e.target.files[0];
  const preview=document.getElementById("preview");

  if(file){
    preview.src=URL.createObjectURL(file);
    preview.style.display="block";
  }
});