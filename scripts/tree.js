class DepartmentTree {
  constructor(data) {
    this.data = data;
    this.nodesMap = new Map();
    this.collapsedNodes = new Set();
    this.searchTerm = '';
    this.buildNodesMap();
  }

  buildNodesMap() {
    this.data.forEach((item) => {
      this.nodesMap.set(item.id, { ...item, children: [] });
    });

    this.data.forEach((item) => {
      if (item.parent === null) {
        return;
      }
      const parent = this.nodesMap.get(item.parent);
      if (parent) parent.children.push(item.id);
    });
  }

  getRootNodes() {
    return this.data
      .filter((item) => item.parent === null)
      .map((item) => item.id);
  }

  toggleNode(nodeId) {
    if (this.collapsedNodes.has(nodeId)) this.collapsedNodes.delete(nodeId);
    else this.collapsedNodes.add(nodeId);
  }

  isCollapsed(nodeId) {
    return this.collapsedNodes.has(nodeId);
  }

  getAllParents(nodeId) {
    const parents = [];
    let current = this.nodesMap.get(nodeId);
    while (current && current.parent !== null) {
      parents.push(current.parent);
      current = this.nodesMap.get(current.parent);
    }
    return parents;
  }

  matchesSearch(name) {
    if (!this.searchTerm) return true;
    return name.toLowerCase().includes(this.searchTerm.toLowerCase());
  }

  getVisibleNodes() {
    const visible = new Set();
    if (!this.searchTerm) return new Set(this.data.map((item) => item.id));

    this.data.forEach((item) => {
      if (this.matchesSearch(item.name)) {
        visible.add(item.id);
        this.getAllParents(item.id).forEach((pid) => visible.add(pid));
      }
    });

    return visible;
  }

  setSearchTerm(term) {
    this.searchTerm = term;
    if (term) this.collapsedNodes.clear(); // разворачиваем всё при поиске
  }

  highlightText(text) {
    if (!this.searchTerm) return text;
    const regex = new RegExp(`(${this.searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
}
export { DepartmentTree };
