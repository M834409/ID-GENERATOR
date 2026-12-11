
function Id(props) {
  return (
    <>
      <div className="idcard">
        <div className="header">
          <h2>{props.data.CompanyName || "Company Name"}</h2>
          <p>{props.data.CompanySlogan || "Company Slogan"}</p>
        </div>

        <div className="details">
          <h3>Name: {props.data.Name}</h3>
          <h3>Position: {props.data.Position}</h3>
          <h3>Mobile: {props.data.Mobile}</h3>
          <h3>Email: {props.data.Email}</h3>
          <h3>Website: {props.data.Website}</h3>
          <h3>Address: {props.data.Address}</h3>
        </div>

        <div className="footer">
  {props.data.Website}
</div>
      </div>
    </>
  );
}

export default Id;
