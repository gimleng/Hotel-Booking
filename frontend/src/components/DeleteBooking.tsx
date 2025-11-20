import { Button } from "react-bootstrap";
import Swal from "sweetalert2";
import axiosInstance from "../features/auth/authService";

const DeleteBooking = ({
  bookingId,
  setBookings,
}: {
  bookingId: string;
  setBookings: Function;
}) => {
  const DeleteConfirmation = async () => {
    const result = await Swal.fire({
      title: "Do you want cancel this booking?",
      showDenyButton: true,
      confirmButtonText: "Cancel booking",
      denyButtonText: `back`,
    });

    if (result.isConfirmed) {
      const token = localStorage.getItem("token");
      try {
        const res = await axiosInstance.delete(`/bookings/${bookingId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 200) {
          Swal.fire("cancel booking complete", "", "success");
          setBookings((prev: any) =>
            prev.filter((booking: any) => booking._id !== bookingId)
          );
        }
      } catch {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
        });
      }
    } else if (result.isDenied) {
    }
  };
  return (
    <>
      <Button variant="danger" size="sm" onClick={DeleteConfirmation}>
        Cancel
      </Button>
    </>
  );
};

export default DeleteBooking;
