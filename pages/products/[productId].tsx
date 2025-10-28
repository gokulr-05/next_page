export default function ProductDetails({
  products,
}: {
  products: { id: string; name: string }[];
}) {
  return (
    <div>
      <h1>Product Details</h1>
    </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const products = await res.json();

  const paths = products.map((product: { id: string }) => ({
    params: { productId: product.id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({
  params,
}: {
  params: { productId: string };
}) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const products = await res.json();
  const time = new Date().toLocaleTimeString();
  return { props: { products: products, time: time } };
}
