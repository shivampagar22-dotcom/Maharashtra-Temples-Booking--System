# Booking Conflict Detection Feature

## Overview
The booking system now prevents double-booking of the same service, time slot, date, and temple combination. If a user tries to book a slot that's already taken, they will see a friendly error message.

## How It Works

### Server-Side (server.js)
1. **Conflict Check Function**: `checkBookingConflict()` checks if a booking with the same:
   - Temple Name
   - Service Type
   - Booking Date
   - Time Slot
   already exists.

2. **Booking Endpoint**: The `/api/bookings` endpoint now:
   - Checks for conflicts before creating a booking
   - Returns HTTP 409 (Conflict) status if slot is already booked
   - Returns detailed conflict information

### Client-Side (script.js)
1. **Error Handling**: The booking form now:
   - Detects conflict errors (HTTP 409)
   - Shows a user-friendly error message
   - Displays booking details that conflicted
   - Provides suggestions for alternative options

2. **User-Friendly Messages**:
   - English: "This time slot is already booked. Please choose a different time slot or date."
   - Marathi: "हा टाइम स्लॉट आधीच बुक केलेला आहे. कृपया वेगळा टाइम स्लॉट किंवा तारीख निवडा."

## Features

### ✅ Conflict Detection
- Checks temple + service + date + time slot combination
- Works with both SQLite database and JSON file storage
- Prevents duplicate bookings

### ✅ User-Friendly Error Messages
- Clear error message with details
- Shows what was selected
- Suggests alternatives (different time slot, date, or come later)
- Bilingual support (English + Marathi)

### ✅ Visual Feedback
- Red warning icon
- Highlighted conflict information
- Suggestions box
- Easy-to-close modal

## Example Error Message

When a conflict is detected, users see:
```
⏰ Time Slot Already Booked

This slot is already booked by another user.

Selected Details:
📍 Temple: Shirdi Sai Baba Temple
🕐 Service: Aarti
📅 Date: 2025-10-15
⏰ Time Slot: 6:00 AM - 8:00 AM

💡 Please choose a different:
• Time slot (morning/evening)
• Date
• Or come later

Marathi: हा टाइम स्लॉट आधीच बुक केलेला आहे. कृपया वेगळा टाइम स्लॉट किंवा तारीख निवडा.
```

## Testing

### Test Scenario 1: Same Slot Booking
1. User A books: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 6:00 AM - 8:00 AM
2. User B tries to book: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 6:00 AM - 8:00 AM
3. Result: User B sees conflict error message

### Test Scenario 2: Different Service
1. User A books: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 6:00 AM - 8:00 AM
2. User B books: Shirdi Sai Baba Temple, Abhishek, 2025-10-15, 6:00 AM - 8:00 AM
3. Result: ✅ Both bookings succeed (different services)

### Test Scenario 3: Different Time Slot
1. User A books: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 6:00 AM - 8:00 AM
2. User B books: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 8:00 AM - 10:00 AM
3. Result: ✅ Both bookings succeed (different time slots)

### Test Scenario 4: Different Date
1. User A books: Shirdi Sai Baba Temple, Aarti, 2025-10-15, 6:00 AM - 8:00 AM
2. User B books: Shirdi Sai Baba Temple, Aarti, 2025-10-16, 6:00 AM - 8:00 AM
3. Result: ✅ Both bookings succeed (different dates)

## API Response

### Success Response
```json
{
  "booking": {
    "id": "1234567890",
    "userId": "user123",
    "templeName": "Shirdi Sai Baba Temple",
    "serviceType": "aarti",
    "bookingDate": "2025-10-15",
    "timeSlot": "morning-6am",
    ...
  }
}
```

### Conflict Error Response
```json
{
  "message": "This time slot is already booked. Please choose a different time slot or date.",
  "conflict": {
    "templeName": "Shirdi Sai Baba Temple",
    "serviceType": "aarti",
    "bookingDate": "2025-10-15",
    "timeSlot": "morning-6am"
  },
  "code": "BOOKING_CONFLICT",
  "status": 409
}
```

## Notes

- Conflict is checked based on: **Temple + Service + Date + Time Slot**
- Same service type on same date and time = conflict
- Different services on same date and time = allowed
- Same service on different dates = allowed
- Same service on same date but different time = allowed

## Future Enhancements

- [ ] Show available time slots before booking
- [ ] Allow multiple bookings per slot (with capacity limit)
- [ ] Real-time slot availability updates
- [ ] Booking calendar view
- [ ] Waitlist for popular slots

