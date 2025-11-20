import { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import { IoBook } from "react-icons/io5";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/reducers/rootReducer";
import axiosInstance from "../features/auth/authService";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const BookModal = ({ hotel }: { hotel: any }) => {
  // redux
  const currentUser = useSelector(
    (state: RootState) => state.hotel.currentuser
  );

  // router
  const navigate = useNavigate();

  // useState
  const [show, setShow] = useState<boolean>(false);
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");

  const handleClose = () => {
    setShow(false);
  };

  const handleShow = (e: any) => {
    e.stopPropagation();
    setShow(true);
  };
  const formatDate = (date: Date) => date.toISOString().split("T")[0];

  const handleCheckInChange = (e: any) => {
    const selectedDate = new Date(e.target.value);
    setCheckIn(formatDate(selectedDate));

    const minCheckout = new Date(selectedDate);
    minCheckout.setDate(minCheckout.getDate() + 1);

    const maxCheckout = new Date(selectedDate);
    maxCheckout.setDate(maxCheckout.getDate() + 3);

    if (checkOut) {
      const currentCheckout = new Date(checkOut);
      if (currentCheckout < minCheckout || currentCheckout > maxCheckout) {
        setCheckOut(formatDate(minCheckout));
      }
    }
  };

  const handleCheckOutChange = (e: any) => {
    setCheckOut(e.target.value);
  };

  const minCheckout = checkIn
    ? formatDate(
        new Date(new Date(checkIn).setDate(new Date(checkIn).getDate() + 1))
      )
    : new Date().toISOString().split("T")[0];

  const maxCheckout = checkIn
    ? formatDate(
        new Date(new Date(checkIn).setDate(new Date(checkIn).getDate() + 3))
      )
    : "";

  const handleBookingSubmit = async (e: any) => {
    e.preventDefault();
    const bookingForm = {
      checkInDate: checkIn,
      checkOutDate: checkOut,
      user: currentUser._id,
    };
    try {
      const res = await axiosInstance.post(
        `/hotels/${hotel.id}/bookings`,
        bookingForm
      );
      if (res.status === 200) {
        Swal.fire({
          title: "Booking completed",
          icon: "success",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/booking");
          }
        });
        setShow(false);
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Sorry..",
        text: err.response.data.message,
      });
    } finally {
    }
  };

  return (
    <>
      <div className="d-grid gap-2">
        {currentUser.role === "admin" ? (
          <Button
            onClick={(e) => handleShow(e)}
            variant="outline-light"
            size="sm"
            disabled
          >
            You are an admin
          </Button>
        ) : (
          <Button
            onClick={(e) => handleShow(e)}
            variant="outline-light"
            size="sm"
          >
            Book
          </Button>
        )}
      </div>
      {show && (
        <div
          className="modal-backdrop-custom"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1040,
          }}
        >
          <Modal
            show={show}
            onHide={handleClose}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            data-bs-theme="dark"
            backdrop="static"
            keyboard={false}
          >
            <Modal.Header>
              <Modal.Title id="contained-modal-title-vcenter">
                <IoBook className="me-2" />
                Booking Detail
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Check-in date</Form.Label>
                  <Form.Control
                    type="date"
                    value={checkIn}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={handleCheckInChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Check-out date</Form.Label>
                  <Form.Control
                    type="date"
                    value={checkOut}
                    onChange={handleCheckOutChange}
                    min={minCheckout}
                    max={maxCheckout}
                    disabled={!checkIn}
                  />
                </Form.Group>
                <div className="d-flex justify-content-end">
                  <Button
                    className="me-2"
                    variant="light"
                    onClick={handleBookingSubmit}
                  >
                    Book Now
                  </Button>
                  <Button
                    variant="light"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClose();
                    }}
                  >
                    Close
                  </Button>
                </div>
              </Form>
            </Modal.Body>
          </Modal>
        </div>
      )}
    </>
  );
};

export default BookModal;
