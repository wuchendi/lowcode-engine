# Outline pane

The outline tree plugin: shows the node tree of the current document and supports selecting, filtering, renaming, hiding and dragging nodes.

- `index.tsx`: `OutlinePlugin`, the plugin entry that registers the pane.
- `controllers/`: the tree models (`TreeMaster`, `Tree`, `TreeNode`) and the pane controller.
- `views/`: the React views of the pane, filter and tree.
