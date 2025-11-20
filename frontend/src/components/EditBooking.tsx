import { Button, Modal, Form } from "react-bootstrap";
import { RiEdit2Fill } from "react-icons/ri";
import { useState } from "react";
import axiosInstance from "../features/auth/authService";
import Swal from "sweetalert2";

const EditBooking = ({
  bookingId,
  setBookings,
}: {
  bookingId: string;
  setBookings: Function;
}) => {
  // redux

  const [show, setShow] = useState<boolean>(false);
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const formatDate = (date: Date) => date.toISOString().split("T")[0];

  const handleShow = (e: any) => {
    e.stopPropagation();
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
  };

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

  const handleEditBookingSubmit = async (e: any) => {
    e.preventDefault();
    const bookingForm = {
      checkInDate: checkIn,
      checkOutDate: checkOut,
    };
    try {
      const res = await axiosInstance.put(
        `/bookings/${bookingId}`,
        bookingForm
      );
      if (res.status === 200) {
        const updatedBooking = res.data.data;
        setBookings((prev: any[]) =>
          prev.map((booking) =>
            booking._id === bookingId ? updatedBooking : booking
          )
        );
        Swal.fire({
          title: "Edit completed",
          icon: "success",
        }).then((result) => {
          if (result.isConfirmed) {
          }
        });
        setShow(false);
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Error..",
        text: err.response.data.message,
      });
    } finally {
    }
  };

  return (
    <>
      <Button onClick={(e) => handleShow(e)} variant="secondary" size="sm">
        Edit
      </Button>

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
            <RiEdit2Fill className="me-2" />
            Edit Booking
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
                onClick={handleEditBookingSubmit}
              >
                Edit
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
    </>
  );
};

export default EditBooking;
