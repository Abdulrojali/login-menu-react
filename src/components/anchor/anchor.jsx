import { Link } from "react-router-dom";
import './anchor.css'
function AnchorCostum({deskripsi,name,links}){
    if(!name || !links){
        return <b className="red">not to be use this anchor</b>
    }
    else{
        return <b className="desk">{deskripsi}<Link className="anchor" to={links}>{name}</Link></b>
    }
}

export default AnchorCostum