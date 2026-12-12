const axios = require('axios');
const marked = require('marked');

axios.get('/jobs?queue=' + location.hash.slice(1)).then(({ data }) => {
  document.getElementById('jobs').innerHTML = marked(data);
});
