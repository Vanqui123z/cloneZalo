import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useEffect, useState } from "react";
import { sendOTP,verifyOTP } from "../services/firebase/handleOTP";
import { useRegister } from "../hooks/auth/useRegister";
type Step = 1 | 2 | 3;

type messageType ={
    message: string;
    type: "error" | "success";
}

function Register() {
  const [phone, setPhone] = useState("");
  const [otp, setOTP] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState<Step>(1);
  const [message, setMessage] = useState<messageType | null>(null);
  const [tokenOTP, setTokenOTP] = useState<any>("");
  const { register, loading, message: registerMessage } = useRegister();

  useEffect(() => {
    if (registerMessage) {
      setMessage({ message: registerMessage, type: "error" });
    }
  }, [registerMessage]);

  const resetAlert = () => {
    setMessage(null);
  };

  const normalizePhone = (phone: string) => {
    let p = phone.trim();
    if (p.startsWith("0")) return "+84" + p.slice(1);
    return p;
  };

const sendCode = async (e: any) => {
  e.preventDefault();
  resetAlert();
  const phoneRegex = /^(\+84|84|0)(3|5|7|8|9)[0-9]{8}$/;
  if (!phoneRegex.test(phone)) {
    setMessage({ message: "Số điện thoại không hợp lệ", type: "error" });
    return;
  }

  try {
    await sendOTP(normalizePhone(phone));
    setMessage({ message: "Mã OTP đã được gửi", type: "success" });
    setStep(2);
  } catch (err: any) {
    setMessage({ message: "Gửi OTP thất bại: " + err.message, type: "error" });
  }
};

const verifyCode = async (e: any) => {
  e.preventDefault();
  resetAlert();

  if (!otp.trim()) {
    setMessage({ message: "Vui lòng nhập mã OTP", type: "error" });
    return;
  }

  try {
    const userResult = await verifyOTP(otp);
    setMessage({ message: "Xác thực OTP thành công", type: "success" });
    console.log("User after OTP verification:", userResult);
    setTokenOTP(userResult);
    setStep(3);
  } catch (err: any) {
    setMessage({ message: "Xác thực OTP thất bại: " + err.message, type: "error" });
  }
};



  const handleRegister = async (e: any) => {
    e.preventDefault();
    resetAlert();

    if (!password || !confirmPassword) {
      setMessage({ message: "Vui lòng nhập đầy đủ mật khẩu", type: "error" });
      return;
    }
    if (password !== confirmPassword) {
      setMessage({ message: "Mật khẩu xác nhận không khớp", type: "error" });
      return;
    }

    try {
      await register(tokenOTP.accessToken, password);
      setMessage({ message: "Đăng ký thành công!", type: "success" });
    } catch {}
  };

  return (
    <Container className="py-4">
      <h1>Register</h1>
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          {message?.type === "error" && <Alert variant="danger" dismissible>{message.message}</Alert>}
          {message?.type === "success" && <Alert variant="success" dismissible>{message.message}</Alert>}

          <div id="recaptcha-container"></div>

          <Form onSubmit={step === 1 ? sendCode : step === 2 ? verifyCode : handleRegister}>
            {step === 1 && (
              <Form.Group>
                <Form.Label>Số điện thoại</Form.Label>
                <Form.Control value={phone} onChange={e => setPhone(e.target.value)} />
                <Button type="submit" className="mt-2">Gửi OTP</Button>
              </Form.Group>
            )}

            {step === 2 && (
              <Form.Group>
                <Form.Label>Mã OTP</Form.Label>
                <Form.Control value={otp} onChange={e => setOTP(e.target.value)} />
                <Button type="submit" className="mt-2">Xác thực</Button>
              </Form.Group>
            )}

            {step === 3 && (
              <>
                <Form.Control
                  className="mb-2"
                  type="password"
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <Form.Control
                  className="mb-2"
                  type="password"
                  placeholder="Xác nhận mật khẩu"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                />
                <Button type="submit" className="w-100">Đăng ký</Button>
              </>
            )}
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Register;
