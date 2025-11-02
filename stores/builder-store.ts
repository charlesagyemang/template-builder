'use client';

import { create } from 'zustand';
import { Component, EmailTemplate, ComponentProps } from '@/types/component';
import { v4 as uuidv4 } from 'uuid';

interface BuilderState {
  template: EmailTemplate;
  selectedComponentId: string | null;
  hoveredComponentId: string | null;
  previewMode: 'desktop' | 'mobile';
  history: EmailTemplate[];
  historyIndex: number;

  // Actions
  selectComponent: (id: string | null) => void;
  hoverComponent: (id: string | null) => void;
  setPreviewMode: (mode: 'desktop' | 'mobile') => void;
  
  addComponent: (component: ComponentProps, parentId?: string) => void;
  updateComponent: (id: string, props: Partial<ComponentProps>) => void;
  deleteComponent: (id: string) => void;
  moveComponent: (id: string, newIndex: number, newParentId?: string) => void;
  duplicateComponent: (id: string) => void;
  
  setTemplate: (template: EmailTemplate) => void;
  updateTemplateName: (name: string) => void;
  
  // History
  saveToHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

// Helper function to find component in tree
function findComponent(
  components: Component[],
  id: string
): { component: Component; parent: Component | null; index: number } | null {
  for (let i = 0; i < components.length; i++) {
    if (components[i].id === id) {
      return { component: components[i], parent: null, index: i };
    }
    if (components[i].children) {
      const found = findComponent(components[i].children!, id);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

// Helper function to find and update component
function updateComponentInTree(
  components: Component[],
  id: string,
  updater: (component: Component) => Component
): Component[] {
  return components.map((component) => {
    if (component.id === id) {
      return updater(component);
    }
    if (component.children) {
      return {
        ...component,
        children: updateComponentInTree(component.children, id, updater),
      };
    }
    return component;
  });
}

// Helper function to delete component from tree
function deleteComponentFromTree(
  components: Component[],
  id: string
): Component[] {
  return components
    .filter((component) => component.id !== id)
    .map((component) => {
      if (component.children) {
        return {
          ...component,
          children: deleteComponentFromTree(component.children, id),
        };
      }
      return component;
    });
}

// Helper function to add component to tree
function addComponentToTree(
  components: Component[],
  newComponent: Component,
  parentId?: string,
  index?: number
): Component[] {
  if (!parentId) {
    // Add to root level
    if (index !== undefined) {
      const newComponents = [...components];
      newComponents.splice(index, 0, newComponent);
      return newComponents;
    }
    return [...components, newComponent];
  }

  // Add to specific parent
  return updateComponentInTree(components, parentId, (parent) => {
    const children = parent.children || [];
    if (index !== undefined) {
      const newChildren = [...children];
      newChildren.splice(index, 0, newComponent);
      return { ...parent, children: newChildren };
    }
    return { ...parent, children: [...children, newComponent] };
  });
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  template: {
    id: uuidv4(),
    name: 'Untitled Template',
    components: [],
    styles: {
      backgroundColor: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      width: 600,
    },
  },
  selectedComponentId: null,
  hoveredComponentId: null,
  previewMode: 'desktop',
  history: [],
  historyIndex: -1,

  selectComponent: (id) => set({ selectedComponentId: id }),
  
  hoverComponent: (id) => set({ hoveredComponentId: id }),
  
  setPreviewMode: (mode) => set({ previewMode: mode }),

  addComponent: (componentProps, parentId) => {
    const newComponent: Component = {
      id: uuidv4(),
      type: componentProps.type,
      props: { ...componentProps, id: uuidv4() },
      children: componentProps.type === 'section' || componentProps.type === 'column' ? [] : undefined,
    };

    set((state) => {
      const newComponents = addComponentToTree(
        state.template.components,
        newComponent,
        parentId
      );
      return {
        template: {
          ...state.template,
          components: newComponents,
        },
        selectedComponentId: newComponent.id,
      };
    });

    get().saveToHistory();
  },

  updateComponent: (id, props) => {
    set((state) => {
      const newComponents = updateComponentInTree(
        state.template.components,
        id,
        (component) => ({
          ...component,
          props: { ...component.props, ...props } as ComponentProps,
        })
      );
      return {
        template: {
          ...state.template,
          components: newComponents,
        },
      };
    });
  },

  deleteComponent: (id) => {
    set((state) => {
      const newComponents = deleteComponentFromTree(
        state.template.components,
        id
      );
      return {
        template: {
          ...state.template,
          components: newComponents,
        },
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
      };
    });
    get().saveToHistory();
  },

  moveComponent: (id, newIndex, newParentId) => {
    // Find the component to move
    const state = get();
    const found = findComponent(state.template.components, id);
    if (!found) return;

    // Remove from old location
    let newComponents = deleteComponentFromTree(
      state.template.components,
      id
    );

    // Add to new location
    newComponents = addComponentToTree(
      newComponents,
      found.component,
      newParentId,
      newIndex
    );

    set({
      template: {
        ...state.template,
        components: newComponents,
      },
    });
    get().saveToHistory();
  },

  duplicateComponent: (id) => {
    const state = get();
    const found = findComponent(state.template.components, id);
    if (!found) return;

    const duplicated: Component = {
      ...found.component,
      id: uuidv4(),
      props: { ...found.component.props, id: uuidv4() },
      children: found.component.children
        ? found.component.children.map((child) => ({
            ...child,
            id: uuidv4(),
            props: { ...child.props, id: uuidv4() },
          }))
        : undefined,
    };

    const newComponents = addComponentToTree(
      state.template.components,
      duplicated,
      found.parent?.id,
      found.index + 1
    );

    set({
      template: {
        ...state.template,
        components: newComponents,
      },
      selectedComponentId: duplicated.id,
    });
    get().saveToHistory();
  },

  setTemplate: (template) => {
    set({ template, selectedComponentId: null });
    get().saveToHistory();
  },

  updateTemplateName: (name) => {
    set((state) => ({
      template: {
        ...state.template,
        name,
      },
    }));
  },

  saveToHistory: () => {
    const state = get();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(state.template)));
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const state = get();
    if (!state.canUndo()) return;
    const newIndex = state.historyIndex - 1;
    set({
      template: JSON.parse(JSON.stringify(state.history[newIndex])),
      historyIndex: newIndex,
      selectedComponentId: null,
    });
  },

  redo: () => {
    const state = get();
    if (!state.canRedo()) return;
    const newIndex = state.historyIndex + 1;
    set({
      template: JSON.parse(JSON.stringify(state.history[newIndex])),
      historyIndex: newIndex,
      selectedComponentId: null,
    });
  },

  canUndo: () => {
    const state = get();
    return state.historyIndex > 0;
  },

  canRedo: () => {
    const state = get();
    return state.historyIndex < state.history.length - 1;
  },
}));

