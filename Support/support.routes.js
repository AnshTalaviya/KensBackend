// routes/support.routes.js
const express = require('express');
const { createSupport, updateSupportStatus, getAllSupports, deleteSupport } = require('./support.controller');
const Supportrouter = express.Router();

Supportrouter.post('/create',createSupport);
Supportrouter.get('/', getAllSupports);
Supportrouter.put('/:id/status', updateSupportStatus);
Supportrouter.delete('/:id', deleteSupport);

module.exports = Supportrouter;
