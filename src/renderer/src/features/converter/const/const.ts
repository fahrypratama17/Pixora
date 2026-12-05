import { OutputFormat } from '../store/converter.store';

export const formats: {
  value: OutputFormat;
  label: string;
  detail: string;
}[] = [
  {
    value: "webp",
    label: "WebP",
    detail: "For Websites",
  },
  {
    value: "png",
    label: "PNG",
    detail: "Lossless",
  },
  {
    value: "jpeg",
    label: "JPG",
    detail: "Universal",
  },
  {
    value: "avif",
    label: "AVIF",
    detail: "Modern",
  },
];
