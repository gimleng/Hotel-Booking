import axiosInstance from "../../features/auth/authService";
import { useEffect, useState } from "react";
import { Container, Col, Row, Card } from "react-bootstrap";
import { MapContainer, TileLayer } from "react-leaflet";
import BookModal from "../BookModal";
import L from "leaflet";

const Hotels = () => {
  const [map, setMap] = useState<any>();
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState();

  const hotelIcon = L.icon({
    iconUrl: "/assets/images/hotel-icon.png",
    iconSize: [32, 32],
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const getHotels = async () => {
      try {
        const res = await axiosInstance.get("/hotels", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const HotelData = res.data.data;
        setHotels(HotelData);
      } catch {}
    };
    if (token) {
      getHotels();
    }
  }, []);

  useEffect(() => {
    if (map && hotels) {
      hotels.forEach((h: any) => {
        const hotelLocation: any = [h.latitude, h.longitude];
        L.marker(hotelLocation, { icon: hotelIcon }).addTo(map);
      });
    }
  }, [map, hotels]);

  useEffect(() => {
    if (selectedHotel) {
      const hotelDetail: any = hotels.find((h: any) => h.id === selectedHotel);
      if (hotelDetail) {
        const hotelLocation = [hotelDetail.latitude, hotelDetail.longitude];
        map.flyTo(hotelLocation, 18);
      } else {
        return;
      }
    }
  }, [selectedHotel]);
  return (
    <Container fluid>
      <Row>
        {/* Left */}
        <Col md={9} style={{ height: "100vh", padding: 0 }}>
          <MapContainer
            center={[13.7563, 100.5018]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
            ref={setMap}
            zoomControl={false}
          >
            <TileLayer url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"/>
          </MapContainer>
        </Col>

        {/* Right */}
        <Col
          md={3}
          className="bg-dark text-light overflow-auto"
          style={{ height: "100vh", padding: "1rem" }}
        >
          <h4 className="mb-3">Hotel List</h4>
          {hotels.map((hotel: any) => (
            <Card
              key={hotel.id}
              className={`mb-3 ${
                selectedHotel === hotel.id ? "border-light" : "border-secondary"
              }`}
              bg="dark"
              text="light"
              onClick={() => setSelectedHotel(hotel.id)}
              style={{ cursor: "pointer" }}
            >
              <Card.Body>
                <Card.Title>{hotel.name}</Card.Title>
                <Card.Text>Tel: {hotel.tel}</Card.Text>
                <Card.Text>
                  Address: {hotel.address} {hotel.province} {hotel.postalcode}
                </Card.Text>
              </Card.Body>
              <BookModal hotel={hotel} />
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default Hotels;
