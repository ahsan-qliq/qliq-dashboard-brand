export type Language = {
  _id: string;
  name: string;
  isActive: boolean;
  createdAt: string; 
  updatedAt: string; 
};


export type Category = {
  _id: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string; 
  updatedAt: string; 
  __v: number;
};
