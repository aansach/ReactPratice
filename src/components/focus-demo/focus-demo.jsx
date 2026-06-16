import { useState } from "react"
export function FocusDemo() {
    const [code, setCode] = useState( '');
    const [tip, setTip] = useState( '');

    function handleChange(e) {
        setCode(e.target.value);
    }
    function handleBlur() {
        setCode(code.toUpperCase());
        setTip( '');
    }
    function handleFocus() {
        setTip( 'eg : IFSC Code SBIN000022, HDFC932234');
    }
    return (
        < div className="container - fluid p -2" >
            <dl >

                <dt > Your Bank IFSC Code </ dt >
                <dd >
                    < input type="text"
                        onFocus={handleFocus}
                        onChange={handleChange}
                        value={code}
                        onBlur={handleBlur} />
                </ dd >
                < dd className="fs -7 text - warning" >
                    {tip}
                </ dd >
            </ dl >
        </ div >
    )
}