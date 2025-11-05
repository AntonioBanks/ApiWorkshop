fetch('http.//dogapi.dog/api/v2/breeds')
.then(response => console.log( 'Info Found:'))
.then(data => console.log(data))
.catch(error => console.error('Error;', error))