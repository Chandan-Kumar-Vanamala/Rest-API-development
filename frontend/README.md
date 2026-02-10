# SIM Activation Console

React UI for the Main (customer) and Actuator microservices.

## Quick start

1. Run the services:
   - Main service on port 8081
   - Actuator service on port 8082
2. Configure API URLs (optional):
   - Copy `.env.example` to `.env` and edit if needed
3. Start the UI:
   - `npm install`
   - `npm run dev`

The UI uses:
- `POST /customer` on the Main service
- `GET /actuate/activation/{id}` on the Actuator service
