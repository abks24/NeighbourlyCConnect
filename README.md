# Neighbourly Connect | Bridging Residents and Reliable Service Providers

Effortlessly connect residents with trusted home service providers. Our E-Society Management platform ensures easy access to local experts for plumbing, electrical work, cleaning, and more within the community.

## Live Demo

Check out the live demo of our project [here](httpshttps://neighbourly-connect.web.app/).

## Features

- **User Authentication:** Secure user registration and login system with JWT authentication. Users can also sign up or log in using their Google accounts.
- **Service Management:** Workers can create, update, and delete their services. Residents can book services and view their booking history.
- **User Roles:** The application has three user roles: Admin, Worker, and Resident. Each role has a dedicated dashboard with specific functionalities.
- **Admin Dashboard:** Admins can manage users, and handle reported activities.
- **Worker Dashboard:** Workers can manage their services, view their bookings, and update their profiles.
- **Resident Dashboard:** Residents can book services, manage their bookings, and view their profile.
- **Search and Filter:** Users can search for services and filter them based on categories.
- **Responsive Design:** The application is designed to be responsive and work seamlessly on different devices.

## Technologies Used

**Frontend:**
- React
- React-Router-DOM
- Firebase (Authentication)
- Tanstack Query
- Axios
- React-Icons
- Tailwind CSS
- daisyUI
- AOS (Animate On Scroll)

**Backend:**
- Node.js
- Express.js
- MongoDB (Database)

## Installation

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/abks24/neighbourly-connect.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd neighbourly-connect
   ```
3. **Install dependencies for the client:**
   ```bash
   cd neighbourly-client
   npm install
   ```
4. **Install dependencies for the server:**
   ```bash
   cd ../neighbourly-server
   npm install
   ```
5. **Set up environment variables:**
   - Create a `.env` file in the `neighbourly-client` directory and add your Firebase configuration keys.
   - Create a `.env` file in the `neighbourly-server` directory and add your MongoDB connection string and other required environment variables.

6. **Run the development servers:**
   - For the client, run `npm run dev` from the `neighbourly-client` directory.
   - For the server, run `npm start` from the `neighbourly-server` directory.

## Screenshots

![Home Page](httpshttps://i.ibb.co/8g7vYCF/neighbourly-connect-home.png)
*Fig: Home Page*

![Services Page](https://i.ibb.co/8g7vYCF/neighbourly-connect-services.png)
*Fig: Services Page*

![Dashboard](https://i.ibb.co/8g7vYCF/neighbourly-connect-dashboard.png)
*Fig: Dashboard*

## Contact

If you have any questions or feedback, please feel free to contact me at [abks24@example.com](mailto:abks24@example.com).
