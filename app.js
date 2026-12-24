const listEl = document.getElementById('devlog-list');
const countEl = document.getElementById('posts-count');

countEl.textContent = `Записей: ${DEVLOG_POSTS.length}`;

DEVLOG_POSTS.forEach((post) => {
  const card = document.createElement('article');
  card.className = 'post-card';

  card.innerHTML = `
    <div class="post-meta">
      <span class="post-tag">${post.tag}</span>
      <span>${post.date}</span>
    </div>
    <h3>${post.title}</h3>
    <p>${post.text}</p>
  `;

  listEl.appendChild(card);
});