import { CompressFormat } from '../store/compressor.store';

export const formats: {
  value: CompressFormat;
  label: string;
  detail: string;
}[] = [
  {
    value: "webp",
    label: "WebP",
    detail: "Recommended",
  },
  {
    value: "jpeg",
    label: "JPG",
    detail: "Compatible",
  },
];
