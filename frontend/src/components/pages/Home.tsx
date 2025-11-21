import { motion } from "framer-motion";
import { Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { type RootState } from "../../redux/reducers/rootReducer";
import { useNavigate } from "react-router-dom";
import Signin from "../Signin";

export default function Home() {
  // redux
  const currentUser = useSelector(
    (state: RootState) => state.hotel.currentuser
  );
  // router
  const navigate = useNavigate();
  return (
    <div style={{ height: "100vh", width: "100%", position: "relative" }}>
      <div
        style={{
          backgroundImage: "url('/assets/images/HomeBG.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100%",
          width: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
      />

      <div
        className="d-flex justify-content-center align-items-center text-white text-center p-4"
        style={{ height: "100%", position: "relative", zIndex: 2 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="fw-bold display-4 mb-3">Find Your Perfect Stay</h1>

          <p className="lead mb-4">
            Discover luxury rooms, amazing destinations, and the best prices.
          </p>
          {currentUser ? (
            <Button size="lg" onClick={() => navigate("/hotels")}>
              Book Now
            </Button>
          ) : (
            <Button size="lg">
              <Signin />
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
