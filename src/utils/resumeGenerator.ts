import { RESUME_ASSET } from '../data/portfolio';

export function downloadResumePdf(): void {
  const link = document.createElement('a');
  link.href = RESUME_ASSET.url;
  link.download = RESUME_ASSET.downloadFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
