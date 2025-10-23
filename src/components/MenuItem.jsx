export default function MenuItem({ img, name, price }) {
  return (
    <li className="item" style={{ display: "flex",border: "1px solid"}}> 
      <img src={img} alt={name} width={96} height={96} />
      <div style={{margin:"10px"}}>
        <p>{name}</p>
        <p>{price}</p>
      </div>
    </li>
  );
}
