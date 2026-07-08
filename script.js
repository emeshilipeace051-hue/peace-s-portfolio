
document.getElementById('contactForm').addEventListener("submit", async  (e) => {
  e.preventDefault();

  const formData ={
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value
  };
  const response = await fetch("http://localhost3000/send", {
    method: "POST",
    headers: {
      "content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  });
  const result = await response.json();
  alert(result.message);
});

