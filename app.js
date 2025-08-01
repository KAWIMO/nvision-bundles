fetch('data.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('app').innerText = JSON.stringify(data[0], null, 2);
  });