import express from 'express';
const route = express.Router();
import { homecontroller, createcontroller } from '../controllers/homecontroller.js';
import { readController } from '../controllers/readController.js';
import { editController, updateController,deleteController } from '../controllers/editcontroller.js';
route.get('/', homecontroller);
route.post('/', createcontroller)
route.get('/read', readController)
route.get('/edit/:id', editController)
route.post('/update/:id', updateController)
route.post('/delete/:id', deleteController)
export default route;
