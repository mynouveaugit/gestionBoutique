
require('dotenv').config();
const express=require('express')
 const connectDB= require('./server/config/db')
const expressLayout = require('express-ejs-layouts');
const session = require('express-session');
const flash  = require('connect-flash')//message

const methodOverride = require('method-override');

const app = express();
const port = 5000 || process.env.PORT;
 connectDB();
app.use(express.urlencoded({ extended: true}));
app.use(express.json());
app.use(methodOverride('_method'));

//static fichiers

app.use(express.static('public'));
//express session
app.use(
    session({
       secret:'secret', 
       resave: false,
       saveUninitialized: true, 
       cookie:{
        maxAge: 1000*60*60*24   // 1heure//*60*24*7,// envertie en seconde 1 week
       
    }
    })
)
app.use(flash({sessionKeyName: 'flashMessage'}))

const protect = (req,res,next) => {
    

   /* if(req.session.client.admin!="admin" && req.originalUrl.includes('/viewUser')){// Vérifie si l'URL contient "/viewUser"
        res.redirect('/');
    }
      */
 

    if(!req.session.client || req.session.client.admin!="admin") {
     res.redirect('login');
    }
    else{
  
      next();
    }

   
};

//template engine ou moteur
app.use(expressLayout);
app.set('layout','./layouts/main');
app.set('view engine','ejs');


//acceuil

//crud clients
app.get('/',protect,require('./server/routes/customer')); 
app.get('/view/:id',require('./server/routes/customer'));
app.get('/add',protect,require('./server/routes/customer'));
app.post('/add',protect,require('./server/routes/customer'));
app.get('/edit/:id',protect,require('./server/routes/customer'));
app.put('/edit/:id',protect,require('./server/routes/customer'));
app.delete('/edit/:id',protect,require('./server/routes/customer'));
app.post('/search',protect,require('./server/routes/customer'));

//produits
app.get('/product', protect,require('./server/routes/product'));
//router.get('/about', productController.about);

app.get('/addProduct', protect,require('./server/routes/product'));
app.post('/addProduct', protect,require('./server/routes/product'));

app.get('/viewProduct/:id', protect,require('./server/routes/product'));

app.get('/editProduct/:id', protect,require('./server/routes/product'));
app.put('/editProduct/:id', protect,require('./server/routes/product'));
app.delete('/editProduct/:id', protect,require('./server/routes/product'));

app.post('/searchProduct', protect,require('./server/routes/product'));



//category

app.get('/category', protect,require('./server/routes/category'));
//router.get('/about', productController.about);
app.get('/product_cat/:id', protect,require('./server/routes/category'));
app.get('/addCategory', protect, require('./server/routes/category'));
app.post('/addCategory', protect,require('./server/routes/category'));

app.get('/viewCategory/:id', protect,require('./server/routes/category'));

app.get('/editCategory/:id', protect, require('./server/routes/category'));
app.put('/editCategory/:id', protect, require('./server/routes/category'));
app.delete('/editCategory/:id', protect, require('./server/routes/category'));

app.post('/searchCategory', protect, require('./server/routes/category'));


//connexion des utilisateurs


// Route pour la page de connexion


// Route pour la page de connexion




app.get('/login',require('./server/routes/connexion'));

app.post('/login',require('./server/routes/connexion'));
app.get('/viewUser/:id',require('./server/routes/connexion'));
app.get('/viewUserInfo/:id',require('./server/routes/connexion'));
//pour l'admin
app.get('/viewAdmin/:id',require('./server/routes/connexion'));//admin info
//command
app.post('/panier/:id',require('./server/routes/connexion'));//ajout ou post panier
app.get('/panier/:id',require('./server/routes/connexion'));// view panier
app.post('/panierdelete/:id',require('./server/routes/connexion'));//delete command
app.post('/command/:id',require('./server/routes/connexion'));//cammde email post
app.post('/searchView',require('./server/routes/connexion'));
app.get('/commandes',require('./server/routes/connexion'));
app.post('/rechercheComand',require('./server/routes/connexion'));
app.get('/historique/:id',require('./server/routes/connexion'));
app.get('/historiqueUser/:id',require('./server/routes/connexion'));

app.post('/rechercheComandUser',require('./server/routes/connexion'));
app.get('/PrintCommand/:id', require('./server/routes/connexion'));
app.get('/PrintCommandAdmin/:id', require('./server/routes/connexion'));
/*app.post('/add',(req,res)=>{
    console.log(req.body)
    const locals = {
        title:'New Customer added',
        description:'Free NodeJS User Management'
    }
    res.render('customer/add',locals);
})*/

//cas d'erreur 404

app.get('*',(req,res)=>{
    res.status(404).render('404_user')
})









//ecouteur ou evenement du port
app.listen(port,()=>{
    console.log(`app est execute au port ${port}`)
})

