import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Container } from "react-bootstrap";
import axiosInstance from "../../features/auth/authService";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/reducers/rootReducer";
import DeleteBooking from "../DeleteBooking";
import EditBooking from "../EditBooking";

interface MyBookingProps {}

const MyBooking: React.FC<MyBookingProps> = () => {
  // redux
  const currentUser = useSelector(
    (state: RootState) => state.hotel.currentuser
  );
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        setLoading(true);
        const response = await axiosInstance.get(`/bookings`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(response.data.data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [currentUser]);

  if (loading) return <Spinner animation="border" />;

  if (error) return <Alert variant="danger">{error}</Alert>;

  if (bookings.length === 0)
    return <Alert variant="info">You have no bookings yet.</Alert>;

  return (
    <Container>
      <h2 className="mt-3 mb-4">
        {currentUser.role === "admin" ? "Manage booking" : "My booking"}
      </h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Hotel</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            {currentUser.role === "admin" && <th>Email</th>}
            <th>Option</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{booking.hotel.name}</td>
              <td>{new Date(booking.checkInDate).toLocaleDateString()}</td>
              <td>{new Date(booking.checkOutDate).toLocaleDateString()}</td>
              {currentUser.role === "admin" && <td>{booking.user.email}</td>}
              <td>
                <div className="d-flex gap-1">
                  <EditBooking
                    bookingId={booking._id}
                    setBookings={setBookings}
                  />
                  <DeleteBooking
                    bookingId={booking._id}
                    setBookings={setBookings}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default MyBooking;
