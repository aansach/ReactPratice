import { useEffect,useState } from "react";
import moment from "moment";
export function DataBinding() {
    const [categories] = useState([ " All ", " Electronics ",
" Fashion " , " Footwear "]);
    return (
        < div className=" container p -4" >
            <h2>Data Binding</h2>
            <p>{moment().format('LLLL')}</p>

        </ div >
    )
}