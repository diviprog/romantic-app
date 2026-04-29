export type SlideType =
  | 'opener'
  | 'stat'
  | 'landmarks'
  | 'visual'
  | 'funny'
  | 'interactive'
  | 'photo'
  | 'closer'

export interface BaseSlide {
  id: string
  type: SlideType
}

export interface OpenerSlide extends BaseSlide {
  type: 'opener'
  label: string
  title: string
  subtitle: string
  image?: string
}

export interface StatSlide extends BaseSlide {
  type: 'stat'
  label: string
  number: number
  unit: string
  caption: string
  accentColor?: 'rose' | 'amber'
}

export interface VisualPlace {
  name: string
  description: string
  image?: string
  x?: number
  y?: number
  meta?: string
  tag?: string
}

export interface VisualSlide extends BaseSlide {
  type: 'visual'
  variant: 'landmarks' | 'dates'
  title: string
  subtitle: string
  places: VisualPlace[]
  mapImage?: string
}

export interface LandmarkSlide extends BaseSlide {
  type: 'landmarks'
  label: string
  title: string
  subtitle: string
  center: { lat: number; lng: number }
  zoom: number
  landmarks: Array<{
    id: string
    name: string
    description: string
    lat: number
    lng: number
    image: string
  }>
}

export interface ChartDatum {
  label: string
  value: number
  color: string
}

export interface FunnySlide extends BaseSlide {
  type: 'funny'
  label: string
  content: string
  caption?: string
  chartData?: ChartDatum[]
}

export interface InteractiveQuestion {
  question: string
  options: [string, string, string, string]
  correctIndex: number
  wrongResponses: string[]
}

export interface InteractiveSlide extends BaseSlide {
  type: 'interactive'
  label: string
  title: string
  questions: InteractiveQuestion[]
  successMessage: string
}

export interface PhotoSlide extends BaseSlide {
  type: 'photo'
  image: string
  caption: string
  subcaption?: string
}

export interface CloserSlide extends BaseSlide {
  type: 'closer'
  label: string
  letter: string[]
  sign: string
}

export type Slide =
  | OpenerSlide
  | StatSlide
  | LandmarkSlide
  | VisualSlide
  | FunnySlide
  | InteractiveSlide
  | PhotoSlide
  | CloserSlide
