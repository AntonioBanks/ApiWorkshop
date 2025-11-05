//import the express module

const express = require ('express');
const app = express();
const port = 3000;

app.use(express.json());

const url = 'https://hub.juheapi.com/aqi/v1/ip?apikey=434306d581f376e3aa290e7c7df966fc&ip=8.8.8.8';

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log('API Response:', data);
  })
  .catch(error => {
    console.error('Error fetching API:', error);
  });




app.listen(port, () => {
    console.log(`Server is running on http://localahost:${port}`);
})
