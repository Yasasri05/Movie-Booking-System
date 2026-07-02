import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Chip,
  Divider,
  CircularProgress
} from '@mui/material';
import {
  CheckCircle,
  Movie,
  CalendarToday,
  EventSeat,
  Receipt
} from '@mui/icons-material';
import api from '../config/axios';

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      const response = await api.get(`/api/bookings/${bookingId}`);
      setBooking(response.data.data);
    } catch (error) {
      console.error('Error fetching booking:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Convert seats safely to an array
  const getSeats = () => {
    if (!booking?.seats) return [];

    if (Array.isArray(booking.seats)) {
      return booking.seats;
    }

    if (typeof booking.seats === 'string') {
      try {
        return JSON.parse(booking.seats);
      } catch (e) {
        console.error('Invalid seats JSON', e);
        return [];
      }
    }

    return [];
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '80vh'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!booking) {
    return (
      <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h6">Booking not found</Typography>

        <Button sx={{ mt: 2 }} onClick={() => navigate('/')}>
          Go Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>

        <Box textAlign="center">
          <CheckCircle
            color="success"
            sx={{ fontSize: 80, mb: 2 }}
          />

          <Typography variant="h4" fontWeight="bold">
            Booking Confirmed!
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Your tickets have been booked successfully.
          </Typography>

          <Chip
            icon={<Receipt />}
            label={`Booking #${booking.bookingNumber || booking.id}`}
            color="success"
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box>

          <Typography variant="subtitle2">Movie</Typography>

          <Box display="flex" alignItems="center" mb={2}>
            <Movie sx={{ mr: 1 }} />
            <Typography>
              {booking.Show?.Movie?.title || 'N/A'}
            </Typography>
          </Box>

          <Typography variant="subtitle2">Date & Time</Typography>

          <Box display="flex" alignItems="center" mb={2}>
            <CalendarToday sx={{ mr: 1 }} />
            <Typography>
              {booking.Show
                ? `${new Date(
                    booking.Show.showDate
                  ).toDateString()} • ${booking.Show.showTime?.slice(0, 5)}`
                : 'N/A'}
            </Typography>
          </Box>

          <Typography variant="subtitle2">Seats</Typography>

          <Box
            display="flex"
            flexWrap="wrap"
            gap={1}
            mb={3}
            mt={1}
          >
            {getSeats().map((seat, index) => (
              <Chip
                key={index}
                icon={<EventSeat />}
                label={`${seat.row}${seat.column}`}
                color="primary"
              />
            ))}
          </Box>

          <Typography variant="subtitle2">
            Cinema
          </Typography>

          <Typography>
            {booking.Show?.Cinema?.name || 'N/A'}
          </Typography>

          <Typography color="text.secondary">
            {booking.Show?.Screen?.name || ''}
          </Typography>

        </Box>

        <Divider sx={{ my: 3 }} />

        <Box
          display="flex"
          justifyContent="space-between"
          mb={3}
        >
          <Typography variant="h6">
            Total Amount
          </Typography>

          <Typography
            variant="h6"
            color="primary"
            fontWeight="bold"
          >
            ₹{booking.totalAmount}
          </Typography>
        </Box>

        <Box display="flex" gap={2}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => navigate('/bookings')}
          >
            View Bookings
          </Button>

          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate('/')}
          >
            Book More
          </Button>
        </Box>

      </Paper>
    </Container>
  );
};

export default BookingConfirmation;