window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const selectedTemplate = params.get("template");

  if (selectedTemplate) {
    document.getElementById("template").value = selectedTemplate;
  }

  if (data.photo) {
    document.getElementById("resumePhoto").src = data.photo;
    document.getElementById("photoContainer").style.display = "block";
  }


  const savedData = localStorage.getItem("resumeData");
  if (savedData) {
    const data = JSON.parse(savedData);

    document.getElementById("name").value = data.name || "";
    document.getElementById("role").value = data.role || "";
    document.getElementById("email").value = data.email || "";
    document.getElementById("phone").value = data.phone || "";
    document.getElementById("summary").value = data.summary || "";
    document.getElementById("skills").value = data.skills || "";
    document.getElementById("education").value = data.education || "";
    document.getElementById("experience").value = data.experience || "";
    document.getElementById("template").value =
      selectedTemplate || data.template || "template1";

    generateResume();
  }
};

function loadTemplateCSS(template) {
  document.getElementById("template-style").href =
    `templates/${template}.css`;
}

function generateResume() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value;
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;
  const template = document.getElementById("template").value;

  const resume = document.getElementById("resume");
  resume.className = "resume-section " + template;

  document.getElementById("r-name").innerText = name || "Your Name";
  document.getElementById("r-role").innerText = role || "Your Role";
  document.getElementById("r-email").innerText = email;
  document.getElementById("r-phone").innerText = phone;
  document.getElementById("r-summary").innerText = summary;
  document.getElementById("r-education").innerText = education;
  document.getElementById("r-experience").innerText = experience;

  const skillsList = document.getElementById("r-skills");
  skillsList.innerHTML = "";

  skills.split(",").forEach(skill => {
    if (skill.trim()) {
      const li = document.createElement("li");
      li.innerText = skill.trim();
      skillsList.appendChild(li);
    }
  });

  loadTemplateCSS(template);
  saveData();
}

// function downloadPDF() {
//   const resume = document.getElementById("resume");

//   html2pdf().set({
//     margin: 0.4,
//     filename: "My_Resume.pdf",
//     html2canvas: { scale: 2 },
//     jsPDF: { format: "a4", orientation: "portrait" }
//   }).from(resume).save();
// }

function downloadPDF() {
  const resume = document.getElementById("resume");

  resume.classList.add("pdf-mode");

  html2pdf().set({
    margin: 0,
    filename: "My_Resume.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 2,
      scrollY: 0,
      windowHeight: resume.scrollHeight
    },
    jsPDF: { unit: "pt", format: "a4", orientation: "portrait" }
  })
    .from(resume)
    .save()
    .then(() => {
      resume.classList.remove("pdf-mode");
    });
}


document.getElementById("photo").addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = document.getElementById("resumePhoto");
    img.src = e.target.result;
    img.style.display = "block";
    document.getElementById("photoContainer").style.display = "block";
    saveData();
  };
  reader.readAsDataURL(file);
});

function saveData() {
  const data = {
    name: name.value,
    role: role.value,
    email: email.value,
    phone: phone.value,
    summary: summary.value,
    skills: skills.value,
    education: education.value,
    experience: experience.value,
    template: template.value,
    photo: document.getElementById("resumePhoto").src || ""
  };

  localStorage.setItem("resumeData", JSON.stringify(data));
}

