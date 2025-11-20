import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/reducers/rootReducer";
import Signin from "./Signin";
import axiosInstance from "../features/auth/authService";
import { useDispatch } from "react-redux";
import { setCurrentUser } from "../redux/actions/hotelActions";

function AppNavbar() {
  // redux
  const dispatch = useDispatch();
  const currentUser = useSelector(
    (state: RootState) => state.hotel.currentuser
  );

  const handleSignOut = async (e: any) => {
    e.preventDefault();
    try {
      await axiosInstance.get("/auth/logout");
      dispatch(setCurrentUser(null));
      localStorage.clear();
    } catch {
      dispatch(setCurrentUser(null));
      localStorage.clear();
    }
    window.location.reload();
  };

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" sticky="top">
      <Container>
        <Navbar.Brand href="/">Hotel Booking</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left side */}
          <Nav className="me-auto">
            {currentUser && (
              <>
                <Nav.Link href="/hotels">Hotels</Nav.Link>
                <Nav.Link href="/booking">
                  {currentUser.role === "admin" ? "Manage booking" : "My booking"}
                </Nav.Link>
              </>
            )}
          </Nav>

          {/* Right side */}
          <Nav>
            {currentUser ? (
              <NavDropdown
                title={currentUser.name}
                id="basic-nav-dropdown"
                align="end"
              >
                <NavDropdown.Item onClick={handleSignOut}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Signin />
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
