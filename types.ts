
export interface ServiceCard {
  id: string;
  title: string;
  image: string;
  description?: string;
}

export interface Transformation {
  id: string;
  before: string;
  after: string;
  title: string;
}
