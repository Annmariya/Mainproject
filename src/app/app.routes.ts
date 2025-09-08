import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Card } from './ui/card/card';
import { Contact } from './contact/contact';
import { Singleproduct } from './singleproduct/singleproduct';
export const routes: Routes = [

    {
        path:'',
        component:Home
    },
    {
        path:'product',
        component:Product
    },
    {
        path:'ui/card',
    component:Card
    },
    {
        path:'contact',
    component:Contact
    },
{
     path:'product/:id',
      component:Singleproduct
    },
];
