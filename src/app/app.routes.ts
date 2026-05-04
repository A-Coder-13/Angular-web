import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { Shop } from './component/shop/shop';
import { DinnerSets } from './component/dinner-sets/dinner-sets';
import { Cups } from './component/cups/cups';
import { Plates } from './component/plates/plates';
import { ServingDishes } from './component/serving-dishes/serving-dishes';
import { Collections } from './component/collections/collections';
import { About } from './component/about/about';
import { Contact } from './component/contact/contact';
import { Registrations } from './component/registrations/registrations';
import { Login } from './component/login/login';
import { Cart } from './component/cart/cart';
import { CreateProduct } from './create-product/create-product';

export const routes: Routes = [
          {path:'',component:Home},
          {
                    path:'shop',component:Shop,
                    children:[
                              {path:"dinner-sets",component:DinnerSets},
                              {path:"cups",component:Cups},
                              {path:"plates",component:Plates},
                              {path:"serving-dishes",component:ServingDishes}
                    ]},
          {path:"collection",component:Collections},
          {path:"about",component:About},
          {path:"contact",component:Contact},
          {path:"registration",component:Registrations},
          {path:"login",component:Login},
          {path:"cart",component:Cart},
          {path:"create_product",component:CreateProduct},
          
];
