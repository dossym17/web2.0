// Route definitions: which function handles which URL
const express = require('./express');
const movieController = require('./movieController');

const router = express.Router();

router.get('/', movieController.getHome);
router.get('/about', movieController.getAbout);
router.get('/contact', movieController.getContact);
router.post('/contact', movieController.postContact);
router.get('/search', movieController.search);
router.get('/item/:id', movieController.getItem);

module.exports = router;
