
import { FigureStyle } from './types';

interface StyleOption {
  id: FigureStyle;
  name: string;
  description: string;
}

export const STYLE_OPTIONS: StyleOption[] = [
  { 
    id: FigureStyle.Cartoon, 
    name: 'Cartoon', 
    description: 'A fun, stylized 3D cartoon character.' 
  },
  { 
    id: FigureStyle.Miniature, 
    name: 'Miniature', 
    description: 'A detailed tabletop-style miniature figure.' 
  },
  { 
    id: FigureStyle.Realistic, 
    name: 'Realistic', 
    description: 'A hyper-realistic, lifelike 3D figure.' 
  },
];
