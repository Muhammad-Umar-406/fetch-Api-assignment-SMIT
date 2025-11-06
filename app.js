function getUser() {
  const username = document.getElementById('username').value.trim();
  const result = document.getElementById('result');

  if (!username) {
    result.innerHTML = '<p>Please enter a username.</p>';
    return;
  }


  result.innerHTML = '<div class="loader"></div><p>Fetching data...</p>';

  setTimeout(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then(response => {
        if (!response.ok) throw new Error('User not found!');
        return response.json();
      })
      .then(data => {
        result.innerHTML = `
          <img class="avatar" src="${data.avatar_url}" alt="Avatar">
          
          <div class="info-box">
            <h3>Name</h3>
            <p>${data.name || data.login}</p>
          </div>

          <div class="info-box">
            <h3>Bio</h3>
            <p>${data.bio || 'No bio available'}</p>
          </div>

          <div class="info-box">
            <h3>Followers & Following</h3>
            <p>Followers: ${data.followers} | Following: ${data.following}</p>
          </div>

          <div class="info-box">
            <h3>Repositories</h3>
            <p>Total Public Repos: ${data.public_repos}</p>
          </div>

          <div class="info-box">
            <h3>GitHub Profile</h3>
            <p><a href="${data.html_url}" target="_blank">${data.html_url}</a></p>
          </div>
        `;
      })
      .catch(error => {
        result.innerHTML = `<p style="color:red;">${error.message}</p>`;
      });
  }, 3000);
 }
