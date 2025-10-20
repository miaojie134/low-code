import { create } from "zustand";
import { nanoid } from "nanoid";

export type ComponentSchema = {
  id: string;
  type: string;
  label: string;
  fieldName: string;
  required?: boolean;
  defaultValue?: unknown;
  props?: Record<string, unknown>;
  children?: ComponentSchema[];
};

type FormMeta = {
  id: string;
  title: string;
  description?: string;
  theme?: string;
  version: number;
};

type FormState = {
  meta: FormMeta;
  components: ComponentSchema[];
  selectedId?: string;
  setMeta: (meta: Partial<FormMeta>) => void;
  addComponent: (component: Omit<ComponentSchema, "id">) => void;
  selectComponent: (componentId?: string) => void;
};

export const useFormStore = create<FormState>((set) => ({
  meta: {
    id: nanoid(),
    title: "未命名表单",
    version: 1
  },
  components: [],
  selectedId: undefined,
  setMeta: (meta) =>
    set((state) => ({
      meta: {
        ...state.meta,
        ...meta
      }
    })),
  addComponent: (component) =>
    set((state) => ({
      components: [
        ...state.components,
        {
          id: nanoid(),
          ...component
        }
      ]
    })),
  selectComponent: (componentId) =>
    set(() => ({
      selectedId: componentId
    }))
}));

