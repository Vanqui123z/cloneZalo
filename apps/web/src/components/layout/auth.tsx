import { Outlet } from "react-router-dom";

const AuthLayout = () => {
    return (
        <>
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card mt-5">
                        <div className="card-body">
                            <Outlet />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )

}
export default AuthLayout;