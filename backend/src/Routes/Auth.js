const express = require('express');
 const router = express.Router();
 
  const Authdata = require('../Controller/Auth')
  
router.post('/resgitation', Authdata.resgitation);



 module.exports = router;