import Card from './Card.jsx';

export default function Product({ title, price }) {
  return (
    <Card>
      <h2>{title}</h2>
      <p>Price: ${price}</p>
    </Card>
  );
}
