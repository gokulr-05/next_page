import Link from "next/link";

export default function Products(props: {
  products: { id: string; name: string }[];
  time: string;
}) {
  return (
    <div>
      <h1>Products {props.time}</h1>
      <div>
        {props.products.map((product) => (
          <div>
          <Link href={`products/${product.id}`} key={product.id}>{product.name}</Link>
          <br />
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const products = await res.json();
  const time = new Date().toLocaleTimeString();
  return { props: { products: products, time: time } };
}
