import React, { useState } from 'react';
import { bookAppointment } from '../../services/appointmentApi';

const BookingWizard = ({ preFilledReason, onBookingComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    reason: preFilledReason || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      // We can still send the form data to backend if needed
      await bookAppointment({
        ...formData,
        consultationType: 'Video',
        preferredDate: new Date().toISOString().split('T')[0],
        preferredTime: '12:00'
      });
      onBookingComplete();
    } catch (err) {
      setError('Failed to process. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-wizard">
      <h4>Personal Details</h4>
      <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
      <input name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange} />
      <textarea name="reason" placeholder="Description" value={formData.reason} onChange={handleChange} rows={4} />
      
      {error && <p className="error-text">{error}</p>}
      
      <button onClick={handleSubmit} disabled={!formData.name || !formData.phone || isSubmitting}>
        {isSubmitting ? 'Processing...' : 'Book Appointment'}
      </button>
    </div>
  );
};

export default BookingWizard;
