import { useParams } from 'react-router-dom';

export default function Ex2_ReviewDetail() {
  const { productId, reviewId } = useParams();
  return <h2 style={{ color: '#15803d' }}>Review {reviewId} for Product {productId}</h2>;
}