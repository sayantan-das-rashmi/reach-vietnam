import { copraDryingPhoto } from '@/lib/products';
import PageHero from './components/PageHero';

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title={<>Page not <em>found.</em></>} sub="The page you’re looking for has moved or doesn’t exist." image={copraDryingPhoto.src} />
  );
}
