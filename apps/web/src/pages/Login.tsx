import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { useLogin } from '../hooks/auth/useLogin';
import { Link } from 'react-router-dom';

function Login() {

    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    
    const { dataLogin, loading, message } = useLogin();

    // call api
    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            const data = await dataLogin(phone, password);
            console.log("Login success:", data);
        } catch {
            console.log("Login failed");
        }
    };

    return (
        
        loading ? <div>Loading...</div> :
        <>
            <h1>Login Page</h1>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Phone number</Form.Label>
                    <Form.Control type="text" placeholder="Enter number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <Form.Text className="text-muted">
                        We'll never share your phone with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    <Form.Check type="checkbox" label="Check me out" />
                    <span className={`${message === 'Login successful' ? 'text-success' : 'text-danger'}`}>{message}</span>

                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
            <Link to="/auth/register">Register </Link>
        </>
    );
}

export default Login;