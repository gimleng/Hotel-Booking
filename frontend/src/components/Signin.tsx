import { Button, Nav, Form, Modal } from "react-bootstrap";
import { useState } from "react";
import { FaSignInAlt } from "react-icons/fa";
import axiosInstance from "../features/auth/authService";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCurrentUser } from "../redux/actions/hotelActions";

function MyVerticallyCenteredModal(props: any) {
  //redux
  const dispatch = useDispatch();

  // useState
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  // set Sign-in Form
  const handleSigninChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axiosInstance.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        dispatch(setCurrentUser(res.data.data));
      } catch (err: any) {
        localStorage.clear();
        dispatch(setCurrentUser(null));
      } finally {
      }
    };

    fetchUser();
  }, []);

  const handleSigninSubmit = async (e: any) => {
    e.preventDefault();
    const signinForm = { email: email, password: password };
    try {
      const res = await axiosInstance.post("/auth/login", signinForm);
      localStorage.setItem("token", res.data.token);

      const userRes = await axiosInstance.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${res.data.token}`,
        },
      });
      dispatch(setCurrentUser(userRes.data));
    } catch (err: any) {
      localStorage.clear();
      dispatch(setCurrentUser(null));
    } finally {
      window.location.reload();
    }
  };
  return (
    <Modal
      show={props.show}
      onHide={props.handleClose}
      aria-labelledby="contained-modal-title-vcenter"
      centered
      data-bs-theme="dark"
    >
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          <FaSignInAlt className="me-2" />
          Sign-in
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              placeholder="Enter email"
              onChange={handleSigninChange}
              value={email}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleSigninChange}
              value={password}
            />
          </Form.Group>
          <Button variant="light" onClick={handleSigninSubmit}>
            Sign-in
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

function Signin() {
  const [modalShow, setModalShow] = useState(false);

  const handleClose = () => setModalShow(false);
  const handleShow = () => setModalShow(true);

  return (
    <>
      <Nav.Link onClick={() => setModalShow(true)}>Sign-in</Nav.Link>

      <MyVerticallyCenteredModal
        show={modalShow}
        handleClose={handleClose}
        handleShow={handleShow}
      />
    </>
  );
}

export default Signin;
