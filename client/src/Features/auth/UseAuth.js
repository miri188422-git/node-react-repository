
import {useSelector} from "react-redux"
import {jwtDecode} from "jwt-decode"

const useAuth=()=>{
    const token=useSelector((state)=>state.auth.token)
    console.log(token);
    var obj
    if(token)
         obj=jwtDecode(token);

    // const {id,userName,fullName,roles,activa,phone,email} =obj;
    
    return [obj]

}

export default useAuth;
