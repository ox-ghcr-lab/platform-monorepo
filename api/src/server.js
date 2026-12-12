const { exec } = require('child_process');
const express = require('express');
const _ = require('lodash');

const app = express();
app.use(express.json());
app.get('/jobs', (req, res) => exec('ls jobs/' + req.query.queue, (error, stdout) => res.send(stdout)));
app.post('/jobs', (req, res) => res.json(_.defaultsDeep({ state: 'new' }, req.body)));
app.listen(3000);
