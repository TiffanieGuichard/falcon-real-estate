console.log("JS loaded");

// Load data from local JS file (not JSON fetch anymore)
window.onload = () => {
  renderProperties(properties); // `properties` comes from `data.js`
};

function renderProperties(list) {
  const container = document.getElementById('property-listings');
  container.innerHTML = '';

  list.forEach((p, index) => {
    container.innerHTML += `
      <div class="property-card" onclick="openModal(${index})">
        <img src="${p.image}" alt="${p.title}">
        <h2>${p.title}</h2>
        <p><strong>Location:</strong> ${p.location}, ${p.country}</p>
        <p><strong>Price:</strong> €${p.price.toLocaleString()}</p>
        <p><strong>Golden Visa:</strong> ${p.visaEligible ? '✅' : '❌'}</p>
      </div>
    `;
  });
}

function applyFilters() {
  const keyword = document.getElementById('search').value.toLowerCase();
  const country = document.getElementById('country').value;
  const type = document.getElementById('type').value;
  const visa = document.getElementById('visaFilter').checked;

  const filtered = properties.filter(p => {
    return (
      (!keyword || p.title.toLowerCase().includes(keyword) || p.location.toLowerCase().includes(keyword)) &&
      (!country || p.country === country) &&
      (!type || p.type === type) &&
      (!visa || p.visaEligible)
    );
  });

  renderProperties(filtered);
}

function openModal(index) {
  const p = properties[index];
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-btn" onclick="closeModal()">×</span>
      <h2>${p.title}</h2>
      <img src="${p.image}" alt="${p.title}" class="modal-img" />
      <p><strong>Location:</strong> ${p.location}, ${p.country}</p>
      <p><strong>Price:</strong> €${p.price.toLocaleString()}</p>
      <p><strong>Type:</strong> ${p.type}</p>
      <p><strong>Rooms:</strong> ${p.bedrooms} bed · ${p.bathrooms} bath</p>
      <p><strong>Golden Visa:</strong> ${p.visaEligible ? '✅' : '❌'}</p>
      <p>${p.description}</p>
      <a href="contact.html" class="btn">Request Info</a>
    </div>
  `;
  modal.style.display = 'block';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}
