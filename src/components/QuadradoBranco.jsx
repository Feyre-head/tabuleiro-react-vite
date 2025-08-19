function QuadradoBranco({ texto }) {
  return (
    <div
      style={{
        width: "50px", 
        height:"50px",
        backgroundColor: "black",
        borderRadius: "5px",
        margin:'5px',

      }} className="col4" >
      { texto }
    </div>
  );
}

export default Quadrado;
