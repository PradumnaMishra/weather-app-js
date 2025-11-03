document.getElementById('search').onclick = () => {
  const city = document.getElementById('city').value || 'London';
  document.getElementById('result').innerText = `Showing weather for ${city} (demo)`;
};
