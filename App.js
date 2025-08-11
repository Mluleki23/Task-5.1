// Developer object from spreadsheet
const developer = {
  username: "debugDemon",
  experience: 3.8,
  available: true,
  avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Andrea&size=200", // added size param
  email: "demon@example.com",
  phone: "567-890-1234",
  skills: ["JavaScript", "Jest", "Cypress"],
  bio: "With a keen eye for detail and 3.8 years of experience, debugDemon ensures rock-solid code quality by specializing in JavaScript testing frameworks like Jest and Cypress."
};

// Make sure DOM is loaded before creating elements
document.addEventListener("DOMContentLoaded", function () {

  // Create the card container
  const card = document.createElement("div");
  card.className = "dev-card";

  // Add avatar
  const img = document.createElement("img");
  img.src = developer.avatar;
  img.alt = `${developer.username} avatar`;
  img.onerror = function () {
    img.src = "https://via.placeholder.com/150"; // fallback if image fails
  };
  card.appendChild(img);

  // Add username
  const name = document.createElement("h2");
  name.textContent = developer.username;
  card.appendChild(name);

  // Add experience
  const exp = document.createElement("p");
  exp.innerHTML = `<strong>Experience:</strong> ${developer.experience} years`;
  card.appendChild(exp);


  // Add email
  const email = document.createElement("p");
  email.innerHTML = `<strong>Email:</strong> <a href="mailto:${developer.email}">${developer.email}</a>`;
  card.appendChild(email);

  // Add phone
  const phone = document.createElement("p");
  phone.innerHTML = `<strong>Phone:</strong> ${developer.phone}`;
  card.appendChild(phone);

  // Add skills
  const skills = document.createElement("p");
  skills.innerHTML = `<strong>Skills:</strong> ${developer.skills.join(", ")}`;
  card.appendChild(skills);

  // Add bio
  const bio = document.createElement("p");
  bio.textContent = developer.bio;
  card.appendChild(bio);

  // Append card to body
  document.body.appendChild(card);

});
