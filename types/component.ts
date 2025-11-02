export type ComponentType =
  | 'section'
  | 'column'
  | 'text'
  | 'image'
  | 'button'
  | 'spacer'
  | 'divider';

export interface BaseComponentProps {
  id: string;
  type: ComponentType;
}

export interface TextComponentProps extends BaseComponentProps {
  type: 'text';
  content: string;
  fontSize?: number;
  color?: string;
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontWeight?: 'normal' | 'bold' | '600' | '700';
  lineHeight?: number;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
}

export interface ImageComponentProps extends BaseComponentProps {
  type: 'image';
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  linkUrl?: string;
  align?: 'left' | 'center' | 'right';
  margin?: {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
  };
}

export interface ButtonComponentProps extends BaseComponentProps {
  type: 'button';
  text: string;
  href: string;
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: number;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  fontSize?: number;
  fontWeight?: 'normal' | 'bold' | '600' | '700';
}

export interface SectionComponentProps extends BaseComponentProps {
  type: 'section';
  backgroundColor?: string;
  width?: number | string; // pixels or percentage
  maxWidth?: number | string;
  align?: 'left' | 'center' | 'right';
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
}

export interface ColumnComponentProps extends BaseComponentProps {
  type: 'column';
  width?: number; // 1-12 grid
  backgroundColor?: string;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  margin?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  border?: {
    width?: number;
    style?: 'solid' | 'dashed' | 'dotted' | 'none';
    color?: string;
    radius?: number;
  };
  textAlign?: 'left' | 'center' | 'right';
  verticalAlign?: 'top' | 'middle' | 'bottom';
  minHeight?: number;
  maxHeight?: number;
}

export interface SpacerComponentProps extends BaseComponentProps {
  type: 'spacer';
  height: number;
}

export interface DividerComponentProps extends BaseComponentProps {
  type: 'divider';
  color?: string;
  width?: number;
  style?: 'solid' | 'dashed' | 'dotted';
  align?: 'left' | 'center' | 'right';
}

export type ComponentProps =
  | TextComponentProps
  | ImageComponentProps
  | ButtonComponentProps
  | SectionComponentProps
  | ColumnComponentProps
  | SpacerComponentProps
  | DividerComponentProps;

export interface Component {
  id: string;
  type: ComponentType;
  props: ComponentProps;
  children?: Component[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  components: Component[];
  styles: {
    backgroundColor?: string;
    fontFamily?: string;
    width?: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

