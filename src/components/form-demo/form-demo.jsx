import { useState } from "react";
export function FormDemo() {

    const formik = useFormik({
        initialValues: {
            UserName: '',
            Email: '',
            Mobile: '',
            City: ''
        },
        onSubmit: (user) => {
            console.log(user);
        }
    })
    return (
        <div className="container-fluid p-3">
            <h3>Register User</h3>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" onChange={formik.handleChange} name="UserName" /></dd>
                    <dt>Email</dt>
                    <dd><input type="email" onChange={formik.handleChange} name="Email" /></dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" onChange={formik.handleChange} name="Mobile" /></dd>
                    <dt>City</dt>
                    <dd>
                        <select name="City"
                            onChange={formik.handleChange}>
                            <option>Select City</option>
                            <option>Delhi</option>
                            <option>Chennai</option>
                        </select>
                    </dd>
                </dl>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}