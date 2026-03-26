/// <reference types="vite/client" />
import { UserController } from './controller/UserController';
import { ProductController } from './controller/ProductController';
import { ModelController } from './controller/ModelTrainingController';
import { TFVisorController } from './controller/TFVisorController';
import { TFVisorView } from './view/TFVisorView';
import { UserService } from './service/UserService';
import { ProductService } from './service/ProductService';
import { UserView } from './view/UserView';
import { ProductView } from './view/ProductView';
import { ModelView } from './view/ModelTrainingView';
import Events from './events/events';
import { WorkerController } from './controller/WorkerController';
import type { User } from './types/domain';
import ModelWorker from './workers/modelTrainingWorker?worker';

// Create shared services
const userService = new UserService();
const productService = new ProductService();

// Create views
const userView = new UserView();
const productView = new ProductView();
const modelView = new ModelView();
const tfVisorView = new TFVisorView();

// Create worker using Vite worker import
const mlWorker = new ModelWorker();

// Set up worker message handler
const w = WorkerController.init({
  worker: mlWorker,
  events: Events,
});

const users = await userService.getDefaultUsers();
w.triggerTrain(users);

ModelController.init({
  modelView,
  userService,
  events: Events,
});

TFVisorController.init({
  tfVisorView,
  events: Events,
});

ProductController.init({
  productView,
  productService,
  events: Events,
});

const userController = UserController.init({
  userView,
  userService,
  events: Events,
});

const nonTrainedUser: User = {
  id: 99,
  name: 'Josézin da Silva',
  age: 30,
  purchases: [],
};

void userController.renderUsers(nonTrainedUser);
