# India Vaccination Dashboard

This project is an interactive India Vaccination Dashboard built with React and Recharts. It displays vaccination data by state on an India SVG map alongside a bar chart for the top vaccinated states. The dashboard highlights and synchronizes state selections between the map and chart for easy visualization.

## Features

- Interactive India map with states colored based on vaccination percentage
- Bar chart showing top 6 states by vaccination percent
- Hover effects sync between map and bar chart
- Modern, sleek, responsive design with card layout
- Tooltips display detailed vaccination data
- Color gradient legend

## Demo

Access the live hosted dashboard at:  
https://india-vaccination-dashboard-lac.vercel.app/



## Installation

1. Clone the repository  

git clone https://github.com/your-username/india-vaccination-dashboard.git


2. Navigate to the project directory

cd india-vaccination-dashboard


3. Install dependencies

npm install



4. Start the development server

npm start


The app will be running at [http://localhost:3000](http://localhost:3000).

## Build

To create a production build, run:

npm run build


The build will be saved in the `build/` directory.

## Deployment

This project is configured to deploy easily to [Vercel](https://vercel.com/):

- Push your branch to GitHub
- Import your repository in Vercel
- Vercel automatically builds and hosts the app

## Project Structure

src/
├── components/
│ └── IndiaMap.jsx # Main dashboard component with map and bar chart
├── data/
│ └── vaccinationData.js # Vaccination data by state
├── App.js # Entry point rendering the dashboard
├── index.js # React app bootstrap


## Technologies Used

- React
- Recharts
- JavaScript (ES6+)
- CSS (inline styles)

## License
