import React from "react";

export default function Home(props: any) {
  return <div>
    <h1>Home {props.time}</h1>
    <p>{props.msg}</p>
  </div>;
}

export async function getStaticProps() {
  const msg = "This is rendered in build time";
  const time=new Date().toLocaleTimeString();
  return { props: { msg: msg , time:time} };
}
