import { formatDate, initTheme, initYear, safeHtml } from '/src/scripts/common.js';
import { getPostBySlug } from '/src/scripts/content.js';
import { renderPostContent } from '/src/scripts/render.js';

async function init() {
  initTheme();
  initYear();

  const url = new URL(window.location.href);
  const pathMatch = url.pathname.match(/^\/blog\/([^/]+)\/?$/);
  const pathSlug = pathMatch && pathMatch[1] !== 'post' ? decodeURIComponent(pathMatch[1]) : null;
  const slug = pathSlug || url.searchParams.get('slug');
  if (!slug) {
    window.location.replace('/404.html');
    return;
  }
  if (!pathSlug) window.history.replaceState({}, '', `/blog/${encodeURIComponent(slug)}`);

  const post = await getPostBySlug(slug);
  if (!post) {
    window.location.replace('/404.html');
    return;
  }
  if (post.slug !== slug) {
    window.history.replaceState({}, '', `/blog/${encodeURIComponent(post.slug)}`);
  }

  document.title = `${post.title} · Ponprathiba`;
  document.getElementById('post-date').textContent = formatDate(post.publishDate);
  document.getElementById('post-title').textContent = post.title;
  document.getElementById('post-excerpt').textContent = post.excerpt || '';
  document.getElementById('post-content').innerHTML = renderPostContent(post);
  document.getElementById('post-tags').innerHTML = (post.tags || [])
    .map((tag) => `<li><a href="/blog/tags/?tag=${encodeURIComponent(tag)}">${safeHtml(tag)}</a></li>`)
    .join('');
}

init().catch((error) => {
  console.error(error);
  window.location.replace('/404.html');
});
