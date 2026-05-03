import mongoose, { Schema, Document } from 'mongoose';

export interface IMenuItem extends Document {
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  day?: string;
}

const MenuSchema: Schema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  day: { type: String }
});

export default mongoose.model<IMenuItem>('Menu', MenuSchema);
