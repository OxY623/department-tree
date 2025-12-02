import { DepartmentTree } from './tree.js';
import { TreeRenderer } from './renderer.js';

async function loadData() {
  try {
    const res = await fetch('./data/data.json');
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error('Ошибка загрузки данных из data.json', err);
    return [];
  }
}

(async () => {
  const data = await loadData();

  const tree = new DepartmentTree(data);
  const container = document.getElementById('treeContainer');
  const renderer = new TreeRenderer(tree, container);

  renderer.render();

  const searchInput = document.getElementById('searchInput');
  const clearButton = document.getElementById('clearSearch');

  searchInput.addEventListener('input', (e) => {
    tree.setSearchTerm(e.target.value.trim());
    renderer.render();
  });

  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    tree.setSearchTerm('');
    renderer.render();
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      tree.setSearchTerm('');
      renderer.render();
    }
  });
})();
