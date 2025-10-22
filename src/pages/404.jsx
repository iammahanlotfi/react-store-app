import { TbError404 } from "react-icons/tb"

function PageNotFound() {
  return (
    <div style={{
      "height": "100vh" ,
      "display" : "flex" , 
      "flexDirection": 'column', 
      "alignItems" : "center"
    }} >
      <TbError404 style={{
        "fontSize" : "8rem",
        "color" : "#fe5d42",
      }} />
      <h2 style={{
        "color" : "#fe5d42", 
        "marginLeft": "10px"
      }} >Page not Found!</h2>
    </div>
  )
}

export default PageNotFound