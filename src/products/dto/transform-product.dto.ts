export class TPDTO {
  name: string;
  description: string;
  owner: {
    name: { name: string; surname: string };
    profilepic: string;
    identifier: string;
  };
  quantity: number;
  price: number;
  identifier: string;
  id: string;
  images: string[];
  stars: number;
  createdAt: Date;
  color: string;
  dimensions_x: number;
  dimensions_y: number;
  dimensions_z: number;
  brand: string;
  category: string;
}
