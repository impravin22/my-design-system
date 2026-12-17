export interface PropDoc {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
  required?: boolean;
}

export interface ComponentDoc {
  name: string;
  slug: string;
  description: string;
  props: readonly PropDoc[];
}
