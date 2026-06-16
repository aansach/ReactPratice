import { useState } from "react"
export function PasswordStrength() {
    const [password, setPassword] = useState('');
    const [meterValue, setMeterValue] = useState(1);
    function VerifyPassword(e) {
        if (e.target.value.match(/(?=.*[A-Z])\w{4,10}/)) {
            setPassword('Strong Password');
            setMeterValue(100);
        } else {
            if (e.target.value.length < 4) {
                setPassword('Poor Password');
                setMeterValue(30);
            } else {
                setPassword('Weak Password');
                setMeterValue(70);
            }
        }
    }
    return (
        <div className="container-fluid p-3">
            <h3>Register</h3>
            <dl className="w-25">
                <dt>Password</dt>
                <dd>
                    <input type="password"
                        onKeyUp={VerifyPassword}
                        className="form-control" />
                </dd>
                <dd><meter className="w-100" min="1" max="100"
                    value={meterValue}></meter></dd>
                <dd>
                    {password}
                </dd>
            </dl>
        </div>
    )
}