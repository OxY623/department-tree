class TreeRenderer {
  constructor(tree, container) {
    this.tree = tree;
    this.container = container;
  }

  render() {
    this.container.innerHTML = '';
    const visibleNodes = this.tree.getVisibleNodes();
    const rootNodes = this.tree.getRootNodes();

    const ul = document.createElement('ul');
    ul.className = 'tree-root';

    rootNodes.forEach((id) => {
      if (visibleNodes.has(id)) {
        const li = this.renderNode(id, visibleNodes);
        if (li) ul.appendChild(li);
      }
    });

    this.container.appendChild(ul);
  }

  renderNode(nodeId, visibleNodes) {
    const node = this.tree.nodesMap.get(nodeId);
    if (!node) return null;

    const li = document.createElement('li');
    li.className = 'tree-node';

    const nodeContent = document.createElement('div');
    nodeContent.className = 'node-content';

    const hasChildren = node.children.length > 0;
    const hasVisibleChildren = node.children.some((cid) =>
      visibleNodes.has(cid),
    );

    //стрелочка сворачивания
    const toggle = document.createElement('span');
    toggle.className = 'toggle';
    if (hasVisibleChildren) {
      toggle.innerHTML = this.tree.isCollapsed(nodeId) ? '▶' : '▼';
      toggle.onclick = (e) => {
        e.stopPropagation();
        this.tree.toggleNode(nodeId);
        this.render();
      };
    } else {
      toggle.classList.add('spacer');
    }
    nodeContent.appendChild(toggle);

    //текст узла с подсветкой
    const label = document.createElement('span');
    label.className = 'node-label';
    label.innerHTML = this.tree.highlightText(node.name);
    if (this.tree.matchesSearch(node.name) && this.tree.searchTerm) {
      label.classList.add('highlighted');
    }
    nodeContent.appendChild(label);
    li.appendChild(nodeContent);

    // дети
    if (hasVisibleChildren && !this.tree.isCollapsed(nodeId)) {
      const childUl = document.createElement('ul');
      childUl.className = 'tree-children';
      node.children.forEach((cid) => {
        if (visibleNodes.has(cid)) {
          const childLi = this.renderNode(cid, visibleNodes);
          if (childLi) childUl.appendChild(childLi);
        }
      });
      li.appendChild(childUl);
    }

    return li;
  }
}

export { TreeRenderer };
