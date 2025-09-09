# .env file (create this in your root directory)

PORT=3000
MONGODB_URI=mongodb://localhost:27017/food-ordering
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development

# package.json updates - add these dependencies

npm install bcrypt jsonwebtoken
npm install --save-dev @types/bcrypt @types/jsonwebtoken

# Or add these to your existing package.json dependencies:

# "bcrypt": "^5.1.1",

# "jsonwebtoken": "^9.0.2"

# And devDependencies:

# "@types/bcrypt": "^5.0.2",

# "@types/jsonwebtoken": "^9.0.6"

# API Documentation

## Authentication Endpoints

### POST /api/auth/register

Register a new restaurant admin

```json
{
  "email": "admin@restaurant.com",
  "password": "password123",
  "restaurantName": "Pizza Palace",
  "ownerName": "John Doe",
  "phone": "+1234567890",
  "address": "123 Main St, City"
}
```

### POST /api/auth/login

Login restaurant admin

```json
{
  "email": "admin@restaurant.com",
  "password": "password123"
}
```

## Admin Endpoints (Require Authentication)

All admin endpoints require `Authorization: Bearer <token>` header

### Categories

- GET /api/categories - Get all categories
- POST /api/categories - Create category
- PUT /api/categories/:id - Update category
- DELETE /api/categories/:id - Delete category

### Add-ons

- GET /api/addons - Get all add-ons
- POST /api/addons - Create add-on
- PUT /api/addons/:id - Update add-on
- DELETE /api/addons/:id - Delete add-on

### Menu Items

- GET /api/menu - Get all menu items
- POST /api/menu - Create menu item
- PUT /api/menu/:id - Update menu item
- DELETE /api/menu/:id - Delete menu item

### Orders

- GET /api/orders - Get all orders (with pagination)
- GET /api/orders/:id - Get single order
- DELETE /api/orders/:id - Delete order

### Analytics

- GET /api/analytics/dashboard - Get dashboard analytics
- GET /api/analytics/detailed - Get detailed analytics

## Public Endpoints (No Authentication Required)

### GET /api/public/menu/:restaurantId

Get restaurant menu for customers
Returns restaurant info, categories with items, and available add-ons

### POST /api/public/order

Create new order

```json
{
  "restaurantId": "restaurant_id",
  "customerPhone": "+1234567890",
  "customerName": "Customer Name",
  "items": [
    {
      "menuItemId": "menu_item_id",
      "quantity": 2,
      "addOns": ["addon_id_1", "addon_id_2"]
    }
  ],
  "notes": "Special instructions"
}
```

### GET /api/public/order/:orderId

Get order details for customer confirmation

### GET /api/qr/:restaurantId

Get QR code URL for restaurant menu

## Example Usage Flow

1. **Restaurant Setup:**

   ```bash
   # Register restaurant
   POST /api/auth/register

   # Create categories
   POST /api/categories
   {
     "name": "Pizza",
     "description": "Delicious pizzas"
   }

   # Create add-ons
   POST /api/addons
   {
     "name": "Extra Cheese",
     "price": 2.50,
     "category": "toppings"
   }

   # Create menu items
   POST /api/menu
   {
     "name": "Margherita Pizza",
     "description": "Fresh tomato, mozzarella, basil",
     "price": 12.99,
     "categoryId": "category_id",
     "availableAddOns": ["addon_id_1", "addon_id_2"]
   }
   ```

2. **Customer Ordering:**

   ```bash
   # Get menu (scan QR code leads here)
   GET /api/public/menu/restaurant_id

   # Place order
   POST /api/public/order
   {
     "restaurantId": "restaurant_id",
     "customerPhone": "+1234567890",
     "customerName": "John Customer",
     "items": [
       {
         "menuItemId": "menu_item_id",
         "quantity": 1,
         "addOns": ["extra_cheese_id"]
       }
     ]
   }
   ```

3. **Order Management:**

   ```bash
   # View all orders
   GET /api/orders

   # Get analytics
   GET /api/analytics/dashboard
   ```

## Database Collections Created:

- users (restaurant admins)
- categories (menu categories)
- addons (add-ons/extras)
- menuitems (menu items)
- orders (customer orders)

## Features Included:

✅ JWT Authentication for restaurant admins
✅ Multi-restaurant support
✅ Category management (CRUD)
✅ Add-on management with categories
✅ Menu item management with add-ons
✅ Public menu viewing
✅ Order creation and management
✅ Analytics dashboard
✅ QR code URL generation
✅ Order printing data (formatted JSON)
✅ Comprehensive error handling
✅ Input validation
✅ Pagination for orders
✅ Date range filtering

## Additional Features Added:

- Detailed analytics with category performance
- Hourly order distribution
- Popular items tracking
- Revenue analytics by time periods
- Average order value calculations
- Order search and filtering
- Comprehensive error handling

// ========================================================

// src/types/index.ts
export interface IUser {
\_id?: string;
email: string;
password: string;
restaurantName: string;
ownerName: string;
phone: string;
address: string;
createdAt?: Date;
updatedAt?: Date;
}

export interface ICategory {
\_id?: string;
name: string;
description?: string;
restaurantId: string;
isActive: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IAddOn {
\_id?: string;
name: string;
price: number;
restaurantId: string;
category: string; // e.g., 'size', 'sauce', 'toppings'
isActive: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IMenuItem {
\_id?: string;
name: string;
description: string;
price: number;
categoryId: string;
restaurantId: string;
image?: string;
availableAddOns: string[]; // Array of AddOn IDs
isAvailable: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IOrderItem {
menuItemId: string;
menuItemName: string;
quantity: number;
basePrice: number;
addOns: {
addOnId: string;
addOnName: string;
price: number;
}[];
totalPrice: number;
}

export interface IOrder {
\_id?: string;
restaurantId: string;
customerPhone: string;
customerName?: string;
items: IOrderItem[];
subtotal: number;
tax?: number;
total: number;
notes?: string;
createdAt?: Date;
updatedAt?: Date;
}

export interface AuthRequest extends Request {
user?: {
userId: string;
restaurantId: string;
};
}

// src/models/User.ts
import { Schema, model, Document } from 'mongoose';
import { IUser } from '../types';

const userSchema = new Schema<IUser>({
email: {
type: String,
required: true,
unique: true,
lowercase: true,
trim: true
},
password: {
type: String,
required: true,
minlength: 6
},
restaurantName: {
type: String,
required: true,
trim: true
},
ownerName: {
type: String,
required: true,
trim: true
},
phone: {
type: String,
required: true,
trim: true
},
address: {
type: String,
required: true,
trim: true
}
}, {
timestamps: true
});

export const User = model<IUser & Document>('User', userSchema);

// src/models/Category.ts
import { Schema, model, Document } from 'mongoose';
import { ICategory } from '../types';

const categorySchema = new Schema<ICategory>({
name: {
type: String,
required: true,
trim: true
},
description: {
type: String,
trim: true
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
isActive: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const Category = model<ICategory & Document>('Category', categorySchema);

// src/models/AddOn.ts
import { Schema, model, Document } from 'mongoose';
import { IAddOn } from '../types';

const addOnSchema = new Schema<IAddOn>({
name: {
type: String,
required: true,
trim: true
},
price: {
type: Number,
required: true,
min: 0
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
category: {
type: String,
required: true,
trim: true
},
isActive: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const AddOn = model<IAddOn & Document>('AddOn', addOnSchema);

// src/models/MenuItem.ts
import { Schema, model, Document } from 'mongoose';
import { IMenuItem } from '../types';

const menuItemSchema = new Schema<IMenuItem>({
name: {
type: String,
required: true,
trim: true
},
description: {
type: String,
required: true,
trim: true
},
price: {
type: Number,
required: true,
min: 0
},
categoryId: {
type: Schema.Types.ObjectId,
ref: 'Category',
required: true
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
image: {
type: String,
trim: true
},
availableAddOns: [{
type: Schema.Types.ObjectId,
ref: 'AddOn'
}],
isAvailable: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const MenuItem = model<IMenuItem & Document>('MenuItem', menuItemSchema);

// src/models/Order.ts
import { Schema, model, Document } from 'mongoose';
import { IOrder, IOrderItem } from '../types';

const orderItemSchema = new Schema<IOrderItem>({
menuItemId: {
type: Schema.Types.ObjectId,
ref: 'MenuItem',
required: true
},
menuItemName: {
type: String,
required: true
},
quantity: {
type: Number,
required: true,
min: 1
},
basePrice: {
type: Number,
required: true,
min: 0
},
addOns: [{
addOnId: {
type: Schema.Types.ObjectId,
ref: 'AddOn'
},
addOnName: String,
price: Number
}],
totalPrice: {
type: Number,
required: true,
min: 0
}
});

const orderSchema = new Schema<IOrder>({
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
customerPhone: {
type: String,
required: true,
trim: true
},
customerName: {
type: String,
trim: true
},
items: [orderItemSchema],
subtotal: {
type: Number,
required: true,
min: 0
},
tax: {
type: Number,
default: 0
},
total: {
type: Number,
required: true,
min: 0
},
notes: {
type: String,
trim: true
}
}, {
timestamps: true
});

export const Order = model<IOrder & Document>('Order', orderSchema);

// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../types';

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
const authHeader = req.headers['authorization'];
const token = authHeader && authHeader.split(' ')[1];

if (!token) {
return res.status(401).json({ message: 'Access token required' });
}

jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
if (err) {
return res.status(403).json({ message: 'Invalid or expired token' });
}
req.user = user;
next();
});
};

// src/routes/auth.ts
import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const router = Router();

// Register restaurant admin
router.post('/register', async (req: Request, res: Response) => {
try {
const { email, password, restaurantName, ownerName, phone, address } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = new User({
      email,
      password: hashedPassword,
      restaurantName,
      ownerName,
      phone,
      address
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, restaurantId: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Restaurant registered successfully',
      token,
      restaurant: {
        id: user._id,
        email: user.email,
        restaurantName: user.restaurantName,
        ownerName: user.ownerName,
        phone: user.phone,
        address: user.address
      }
    });

} catch (error) {
console.error('Registration error:', error);
res.status(500).json({ message: 'Server error during registration' });
}
});

// Login restaurant admin
router.post('/login', async (req: Request, res: Response) => {
try {
const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, restaurantId: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      restaurant: {
        id: user._id,
        email: user.email,
        restaurantName: user.restaurantName,
        ownerName: user.ownerName,
        phone: user.phone,
        address: user.address
      }
    });

} catch (error) {
console.error('Login error:', error);
res.status(500).json({ message: 'Server error during login' });
}
});

export default router;

// src/routes/categories.ts
import { Router, Response } from 'express';
import { Category } from '../models/Category';
import { MenuItem } from '../models/MenuItem';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all categories for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const categories = await Category.find({
restaurantId: req.user?.restaurantId
}).sort({ createdAt: -1 });

    res.json(categories);

} catch (error) {
res.status(500).json({ message: 'Error fetching categories', error });
}
});

// Create category
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description } = req.body;

    const category = new Category({
      name,
      description,
      restaurantId: req.user?.restaurantId
    });

    await category.save();
    res.status(201).json(category);

} catch (error) {
res.status(500).json({ message: 'Error creating category', error });
}
});

// Update category
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, isActive } = req.body;

    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, description, isActive },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);

} catch (error) {
res.status(500).json({ message: 'Error updating category', error });
}
});

// Delete category
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
// Check if category has menu items
const menuItems = await MenuItem.find({ categoryId: req.params.id });
if (menuItems.length > 0) {
return res.status(400).json({
message: 'Cannot delete category with existing menu items. Please remove all items first.'
});
}

    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting category', error });
}
});

export default router;

// src/routes/addons.ts
import { Router, Response } from 'express';
import { AddOn } from '../models/AddOn';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all add-ons for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const addOns = await AddOn.find({
restaurantId: req.user?.restaurantId
}).sort({ category: 1, name: 1 });

    res.json(addOns);

} catch (error) {
res.status(500).json({ message: 'Error fetching add-ons', error });
}
});

// Create add-on
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, price, category } = req.body;

    const addOn = new AddOn({
      name,
      price,
      category,
      restaurantId: req.user?.restaurantId
    });

    await addOn.save();
    res.status(201).json(addOn);

} catch (error) {
res.status(500).json({ message: 'Error creating add-on', error });
}
});

// Update add-on
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, price, category, isActive } = req.body;

    const addOn = await AddOn.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, price, category, isActive },
      { new: true }
    );

    if (!addOn) {
      return res.status(404).json({ message: 'Add-on not found' });
    }

    res.json(addOn);

} catch (error) {
res.status(500).json({ message: 'Error updating add-on', error });
}
});

// Delete add-on
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const addOn = await AddOn.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!addOn) {
      return res.status(404).json({ message: 'Add-on not found' });
    }

    res.json({ message: 'Add-on deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting add-on', error });
}
});

export default router;

// src/routes/menu.ts
import { Router, Response } from 'express';
import { MenuItem } from '../models/MenuItem';
import { Category } from '../models/Category';
import { AddOn } from '../models/AddOn';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all menu items for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const menuItems = await MenuItem.find({
restaurantId: req.user?.restaurantId
})
.populate('categoryId', 'name')
.populate('availableAddOns')
.sort({ createdAt: -1 });

    res.json(menuItems);

} catch (error) {
res.status(500).json({ message: 'Error fetching menu items', error });
}
});

// Create menu item
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, price, categoryId, image, availableAddOns } = req.body;

    // Verify category belongs to restaurant
    const category = await Category.findOne({
      _id: categoryId,
      restaurantId: req.user?.restaurantId
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const menuItem = new MenuItem({
      name,
      description,
      price,
      categoryId,
      restaurantId: req.user?.restaurantId,
      image,
      availableAddOns: availableAddOns || []
    });

    await menuItem.save();
    await menuItem.populate('categoryId availableAddOns');
    res.status(201).json(menuItem);

} catch (error) {
res.status(500).json({ message: 'Error creating menu item', error });
}
});

// Update menu item
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, price, categoryId, image, availableAddOns, isAvailable } = req.body;

    // If categoryId is provided, verify it belongs to restaurant
    if (categoryId) {
      const category = await Category.findOne({
        _id: categoryId,
        restaurantId: req.user?.restaurantId
      });

      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
    }

    const menuItem = await MenuItem.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, description, price, categoryId, image, availableAddOns, isAvailable },
      { new: true }
    ).populate('categoryId availableAddOns');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json(menuItem);

} catch (error) {
res.status(500).json({ message: 'Error updating menu item', error });
}
});

// Delete menu item
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const menuItem = await MenuItem.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting menu item', error });
}
});

export default router;

// src/routes/public.ts - Public routes for customers
import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { Category } from '../models/Category';
import { MenuItem } from '../models/MenuItem';
import { AddOn } from '../models/AddOn';
import { Order } from '../models/Order';

const router = Router();

// Get restaurant info and full menu by restaurant ID
router.get('/menu/:restaurantId', async (req: Request, res: Response) => {
try {
const { restaurantId } = req.params;

    // Get restaurant info
    const restaurant = await User.findById(restaurantId).select('-password');
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Get categories with their menu items
    const categories = await Category.find({
      restaurantId,
      isActive: true
    }).sort({ createdAt: 1 });

    const categoriesWithItems = await Promise.all(
      categories.map(async (category) => {
        const items = await MenuItem.find({
          categoryId: category._id,
          isAvailable: true
        }).populate('availableAddOns');

        return {
          ...category.toObject(),
          items
        };
      })
    );

    // Get all add-ons for this restaurant
    const addOns = await AddOn.find({
      restaurantId,
      isActive: true
    }).sort({ category: 1, name: 1 });

    res.json({
      restaurant: {
        id: restaurant._id,
        name: restaurant.restaurantName,
        owner: restaurant.ownerName,
        phone: restaurant.phone,
        address: restaurant.address
      },
      categories: categoriesWithItems,
      addOns
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching menu', error });
}
});

// Create order (customer)
router.post('/order', async (req: Request, res: Response) => {
try {
const {
restaurantId,
customerPhone,
customerName,
items,
notes
} = req.body;

    // Verify restaurant exists
    const restaurant = await User.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = await Promise.all(
      items.map(async (item: any) => {
        const menuItem = await MenuItem.findById(item.menuItemId);
        if (!menuItem) {
          throw new Error(`Menu item ${item.menuItemId} not found`);
        }

        let itemTotal = menuItem.price * item.quantity;

        // Add add-on prices
        const addOnDetails = await Promise.all(
          item.addOns?.map(async (addOnId: string) => {
            const addOn = await AddOn.findById(addOnId);
            if (!addOn) {
              throw new Error(`Add-on ${addOnId} not found`);
            }
            itemTotal += addOn.price * item.quantity;
            return {
              addOnId,
              addOnName: addOn.name,
              price: addOn.price
            };
          }) || []
        );

        subtotal += itemTotal;

        return {
          menuItemId: item.menuItemId,
          menuItemName: menuItem.name,
          quantity: item.quantity,
          basePrice: menuItem.price,
          addOns: addOnDetails,
          totalPrice: itemTotal
        };
      })
    );

    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const order = new Order({
      restaurantId,
      customerPhone,
      customerName,
      items: orderItems,
      subtotal,
      tax,
      total,
      notes
    });

    await order.save();

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: order._id,
        restaurantName: restaurant.restaurantName,
        customerPhone: order.customerPhone,
        customerName: order.customerName,
        items: order.items,
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        notes: order.notes,
        createdAt: order.createdAt
      }
    });

} catch (error) {
console.error('Order creation error:', error);
res.status(500).json({ message: 'Error creating order', error: error.message });
}
});

// Get order by ID (for customer confirmation)
router.get('/order/:orderId', async (req: Request, res: Response) => {
try {
const order = await Order.findById(req.params.orderId)
.populate('restaurantId', 'restaurantName phone address');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);

} catch (error) {
res.status(500).json({ message: 'Error fetching order', error });
}
});

export default router;

// src/routes/orders.ts - Admin order management
import { Router, Response } from 'express';
import { Order } from '../models/Order';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all orders for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { page = 1, limit = 20, startDate, endDate } = req.query;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string)
        }
      };
    }

    const orders = await Order.find({
      restaurantId: req.user?.restaurantId,
      ...dateFilter
    })
    .sort({ createdAt: -1 })
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));

    const totalOrders = await Order.countDocuments({
      restaurantId: req.user?.restaurantId,
      ...dateFilter
    });

    res.json({
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(totalOrders / Number(limit)),
        totalOrders,
        limit: Number(limit)
      }
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching orders', error });
}
});

// Get single order
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const order = await Order.findOne({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);

} catch (error) {
res.status(500).json({ message: 'Error fetching order', error });
}
});

// Delete order
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const order = await Order.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting order', error });
}
});

export default router;

// src/routes/analytics.ts
import { Router, Response } from 'express';
import { Order } from '../models/Order';
import { MenuItem } from '../models/MenuItem';
import { Category } from '../models/Category';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get analytics dashboard data
router.get('/dashboard', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const restaurantId = req.user?.restaurantId;

    // Date ranges
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Total orders and revenue
    const totalOrders = await Order.countDocuments({ restaurantId });
    const totalRevenue = await Order.aggregate([
      { $match: { restaurantId: restaurantId } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Today's stats
    const todayOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfToday }
    });
    const todayRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfToday } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Weekly stats
    const weeklyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfWeek }
    });
    const weeklyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfWeek } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Monthly stats
    const monthlyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfMonth }
    });
    const monthlyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Most popular items
    const popularItems = await Order.aggregate([
      { $match: { restaurantId } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.menuItemId',
          name: { $first: '$items.menuItemName' },
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.totalPrice' }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 }
    ]);

    // Revenue by day (last 7 days)
    const dailyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfWeek } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          revenue: { $sum: '$total' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    res.json({
      overview: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayOrders,
        todayRevenue: todayRevenue[0]?.total || 0,
        weeklyOrders,
        weeklyRevenue: weeklyRevenue[0]?.total || 0,
        monthlyOrders,
        monthlyRevenue: monthlyRevenue[0]?.total || 0
      },
      popularItems,
      dailyRevenue
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching analytics', error });
}
});

// Get detailed analytics
router.get('/detailed', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { startDate, endDate } = req.query;
const restaurantId = req.user?.restaurantId;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string)
        }
      };
    }

    // Category performance
    const categoryPerformance = await Order.aggregate([
      { $match: { restaurantId, ...dateFilter } },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'menuitems',
          localField: 'items.menuItemId',
          foreignField: '_id',
          as: 'menuItem'
        }
      },
      { $unwind: '$menuItem' },
      {
        $lookup: {
          from: 'categories',
          localField: 'menuItem.categoryId',
          foreignField: '_id',
          as: 'category'
        }
      },
      { $unwind: '$category' },
      {
        $group: {
          _id: '$category._id',
          categoryName: { $first: '$category.name' },
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.totalPrice' },
          avgOrderValue: { $avg: '$items.totalPrice' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    // Hourly order distribution
    const hourlyDistribution = await Order.aggregate([
      { $match: { restaurantId, ...dateFilter } },
      {
        $group: {
          _id: { $hour: '$createdAt' },
          orders: { $sum: 1 },
          revenue: { $sum: '$total' }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    // Average order value
    const avgOrderValue = await Order.aggregate([
      { $match: { restaurantId, ...dateFilter } },
      { $group: { _id: null, avgValue: { $avg: '$total' } } }
    ]);

    res.json({
      categoryPerformance,
      hourlyDistribution,
      avgOrderValue: avgOrderValue[0]?.avgValue || 0
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching detailed analytics', error });
}
});

export default router;

// src/server.ts
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Import routes
import authRoutes from './routes/auth';
import categoryRoutes from './routes/categories';
import addonRoutes from './routes/addons';
import menuRoutes from './routes/menu';
import orderRoutes from './routes/orders';
import publicRoutes from './routes/public';
import analyticsRoutes from './routes/analytics';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-ordering')
.then(() => {
console.log('Connected to MongoDB');
})
.catch((error) => {
console.error('MongoDB connection error:', error);
process.exit(1);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/addons', addonRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/public', publicRoutes);

// QR Code route - generates URL for restaurant menu
app.get('/api/qr/:restaurantId', (req, res) => {
const { restaurantId } = req.params;
const menuUrl = `${req.protocol}://${req.get('host')}/menu/${restaurantId}`;

res.json({
menuUrl,
qrCodeData: menuUrl,
message: 'Use this URL to generate QR code for your restaurant menu'
});
});

// Health check
app.get('/api/health', (req, res) => {
res.json({
status: 'OK',
timestamp: new Date().toISOString(),
service: 'Food Ordering API'
});
});

// Error handling middleware
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
console.error('Error:', error);
res.status(error.status || 500).json({
message: error.message || 'Internal Server Error',
...(process.env.NODE_ENV === 'development' && { stack: error.stack })
});
});

// 404 handler
app.use('\*', (req, res) => {
res.status(404).json({ message: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
console.log(`Health check: http://localhost:${PORT}/api/health`);
});

export default app;

// ==============================================

// src/types/index.ts
export interface IUser {
\_id?: string;
email: string;
password: string;
restaurantName: string;
ownerName: string;
phone: string;
address: string;
createdAt?: Date;
updatedAt?: Date;
}

export interface ICategory {
\_id?: string;
name: string;
description?: string;
restaurantId: string;
isActive: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IAddOn {
\_id?: string;
name: string;
price: number;
restaurantId: string;
category: string; // e.g., 'size', 'sauce', 'toppings'
isActive: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IMenuItem {
\_id?: string;
name: string;
description: string;
price: number;
categoryId: string;
restaurantId: string;
image?: string;
availableAddOns: string[]; // Array of AddOn IDs
isAvailable: boolean;
createdAt?: Date;
updatedAt?: Date;
}

export interface IOrderItem {
menuItemId: string;
menuItemName: string;
quantity: number;
basePrice: number;
addOns: {
addOnId: string;
addOnName: string;
price: number;
}[];
totalPrice: number;
}

export interface IOrder {
\_id?: string;
restaurantId: string;
customerPhone: string;
customerName?: string;
items: IOrderItem[];
subtotal: number;
tax?: number;
total: number;
notes?: string;
createdAt?: Date;
updatedAt?: Date;
}

export interface AuthRequest extends Request {
user?: {
userId: string;
restaurantId: string;
};
}

// src/models/User.ts
import { Schema, model, Document } from 'mongoose';
import { IUser } from '../types';

const userSchema = new Schema<IUser>({
email: {
type: String,
required: true,
unique: true,
lowercase: true,
trim: true
},
password: {
type: String,
required: true,
minlength: 6
},
restaurantName: {
type: String,
required: true,
trim: true
},
ownerName: {
type: String,
required: true,
trim: true
},
phone: {
type: String,
required: true,
trim: true
},
address: {
type: String,
required: true,
trim: true
}
}, {
timestamps: true
});

export const User = model<IUser & Document>('User', userSchema);

// src/models/Category.ts
import { Schema, model, Document } from 'mongoose';
import { ICategory } from '../types';

const categorySchema = new Schema<ICategory>({
name: {
type: String,
required: true,
trim: true
},
description: {
type: String,
trim: true
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
isActive: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const Category = model<ICategory & Document>('Category', categorySchema);

// src/models/AddOn.ts
import { Schema, model, Document } from 'mongoose';
import { IAddOn } from '../types';

const addOnSchema = new Schema<IAddOn>({
name: {
type: String,
required: true,
trim: true
},
price: {
type: Number,
required: true,
min: 0
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
category: {
type: String,
required: true,
trim: true
},
isActive: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const AddOn = model<IAddOn & Document>('AddOn', addOnSchema);

// src/models/MenuItem.ts
import { Schema, model, Document } from 'mongoose';
import { IMenuItem } from '../types';

const menuItemSchema = new Schema<IMenuItem>({
name: {
type: String,
required: true,
trim: true
},
description: {
type: String,
required: true,
trim: true
},
price: {
type: Number,
required: true,
min: 0
},
categoryId: {
type: Schema.Types.ObjectId,
ref: 'Category',
required: true
},
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
image: {
type: String,
trim: true
},
availableAddOns: [{
type: Schema.Types.ObjectId,
ref: 'AddOn'
}],
isAvailable: {
type: Boolean,
default: true
}
}, {
timestamps: true
});

export const MenuItem = model<IMenuItem & Document>('MenuItem', menuItemSchema);

// src/models/Order.ts
import { Schema, model, Document } from 'mongoose';
import { IOrder, IOrderItem } from '../types';

const orderItemSchema = new Schema<IOrderItem>({
menuItemId: {
type: Schema.Types.ObjectId,
ref: 'MenuItem',
required: true
},
menuItemName: {
type: String,
required: true
},
quantity: {
type: Number,
required: true,
min: 1
},
basePrice: {
type: Number,
required: true,
min: 0
},
addOns: [{
addOnId: {
type: Schema.Types.ObjectId,
ref: 'AddOn'
},
addOnName: String,
price: Number
}],
totalPrice: {
type: Number,
required: true,
min: 0
}
});

const orderSchema = new Schema<IOrder>({
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
customerPhone: {
type: String,
required: true,
trim: true
},
customerName: {
type: String,
trim: true
},
items: [orderItemSchema],
subtotal: {
type: Number,
required: true,
min: 0
},
tax: {
type: Number,
default: 0
},
total: {
type: Number,
required: true,
min: 0
},
notes: {
type: String,
trim: true
}
}, {
timestamps: true
});

export const Order = model<IOrder & Document>('Order', orderSchema);

// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../types';

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
const authHeader = req.headers['authorization'];
const token = authHeader && authHeader.split(' ')[1];

if (!token) {
return res.status(401).json({ message: 'Access token required' });
}

jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
if (err) {
return res.status(403).json({ message: 'Invalid or expired token' });
}
req.user = user;
next();
});
};

// src/routes/auth.ts
import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const router = Router();

// Register restaurant admin
router.post('/register', async (req: Request, res: Response) => {
try {
const { email, password, restaurantName, ownerName, phone, address } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = new User({
      email,
      password: hashedPassword,
      restaurantName,
      ownerName,
      phone,
      address
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, restaurantId: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Restaurant registered successfully',
      token,
      restaurant: {
        id: user._id,
        email: user.email,
        restaurantName: user.restaurantName,
        ownerName: user.ownerName,
        phone: user.phone,
        address: user.address
      }
    });

} catch (error) {
console.error('Registration error:', error);
res.status(500).json({ message: 'Server error during registration' });
}
});

// Login restaurant admin
router.post('/login', async (req: Request, res: Response) => {
try {
const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, restaurantId: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      restaurant: {
        id: user._id,
        email: user.email,
        restaurantName: user.restaurantName,
        ownerName: user.ownerName,
        phone: user.phone,
        address: user.address
      }
    });

} catch (error) {
console.error('Login error:', error);
res.status(500).json({ message: 'Server error during login' });
}
});

export default router;

// src/routes/categories.ts
import { Router, Response } from 'express';
import { Category } from '../models/Category';
import { MenuItem } from '../models/MenuItem';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all categories for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const categories = await Category.find({
restaurantId: req.user?.restaurantId
}).sort({ createdAt: -1 });

    res.json(categories);

} catch (error) {
res.status(500).json({ message: 'Error fetching categories', error });
}
});

// Create category
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description } = req.body;

    const category = new Category({
      name,
      description,
      restaurantId: req.user?.restaurantId
    });

    await category.save();
    res.status(201).json(category);

} catch (error) {
res.status(500).json({ message: 'Error creating category', error });
}
});

// Update category
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, isActive } = req.body;

    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, description, isActive },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);

} catch (error) {
res.status(500).json({ message: 'Error updating category', error });
}
});

// Delete category
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
// Check if category has menu items
const menuItems = await MenuItem.find({ categoryId: req.params.id });
if (menuItems.length > 0) {
return res.status(400).json({
message: 'Cannot delete category with existing menu items. Please remove all items first.'
});
}

    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting category', error });
}
});

export default router;

// src/routes/addons.ts
import { Router, Response } from 'express';
import { AddOn } from '../models/AddOn';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all add-ons for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const addOns = await AddOn.find({
restaurantId: req.user?.restaurantId
}).sort({ category: 1, name: 1 });

    res.json(addOns);

} catch (error) {
res.status(500).json({ message: 'Error fetching add-ons', error });
}
});

// Create add-on
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, price, category } = req.body;

    const addOn = new AddOn({
      name,
      price,
      category,
      restaurantId: req.user?.restaurantId
    });

    await addOn.save();
    res.status(201).json(addOn);

} catch (error) {
res.status(500).json({ message: 'Error creating add-on', error });
}
});

// Update add-on
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, price, category, isActive } = req.body;

    const addOn = await AddOn.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, price, category, isActive },
      { new: true }
    );

    if (!addOn) {
      return res.status(404).json({ message: 'Add-on not found' });
    }

    res.json(addOn);

} catch (error) {
res.status(500).json({ message: 'Error updating add-on', error });
}
});

// Delete add-on
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const addOn = await AddOn.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!addOn) {
      return res.status(404).json({ message: 'Add-on not found' });
    }

    res.json({ message: 'Add-on deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting add-on', error });
}
});

export default router;

// src/routes/menu.ts
import { Router, Response } from 'express';
import { MenuItem } from '../models/MenuItem';
import { Category } from '../models/Category';
import { AddOn } from '../models/AddOn';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all menu items for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const menuItems = await MenuItem.find({
restaurantId: req.user?.restaurantId
})
.populate('categoryId', 'name')
.populate('availableAddOns')
.sort({ createdAt: -1 });

    res.json(menuItems);

} catch (error) {
res.status(500).json({ message: 'Error fetching menu items', error });
}
});

// Create menu item
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, price, categoryId, image, availableAddOns } = req.body;

    // Verify category belongs to restaurant
    const category = await Category.findOne({
      _id: categoryId,
      restaurantId: req.user?.restaurantId
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const menuItem = new MenuItem({
      name,
      description,
      price,
      categoryId,
      restaurantId: req.user?.restaurantId,
      image,
      availableAddOns: availableAddOns || []
    });

    await menuItem.save();
    await menuItem.populate('categoryId availableAddOns');
    res.status(201).json(menuItem);

} catch (error) {
res.status(500).json({ message: 'Error creating menu item', error });
}
});

// Update menu item
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { name, description, price, categoryId, image, availableAddOns, isAvailable } = req.body;

    // If categoryId is provided, verify it belongs to restaurant
    if (categoryId) {
      const category = await Category.findOne({
        _id: categoryId,
        restaurantId: req.user?.restaurantId
      });

      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
    }

    const menuItem = await MenuItem.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, description, price, categoryId, image, availableAddOns, isAvailable },
      { new: true }
    ).populate('categoryId availableAddOns');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json(menuItem);

} catch (error) {
res.status(500).json({ message: 'Error updating menu item', error });
}
});

// Delete menu item
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const menuItem = await MenuItem.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting menu item', error });
}
});

export default router;

// src/routes/public.ts - Public routes for customers
import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { Category } from '../models/Category';
import { MenuItem } from '../models/MenuItem';
import { AddOn } from '../models/AddOn';
import { Order } from '../models/Order';

const router = Router();

// Get restaurant info and full menu by restaurant ID
router.get('/menu/:restaurantId', async (req: Request, res: Response) => {
try {
const { restaurantId } = req.params;

    // Get restaurant info
    const restaurant = await User.findById(restaurantId).select('-password');
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Get categories with their menu items
    const categories = await Category.find({
      restaurantId,
      isActive: true
    }).sort({ createdAt: 1 });

    const categoriesWithItems = await Promise.all(
      categories.map(async (category) => {
        const items = await MenuItem.find({
          categoryId: category._id,
          isAvailable: true
        }).populate('availableAddOns');

        return {
          ...category.toObject(),
          items
        };
      })
    );

    // Get all add-ons for this restaurant
    const addOns = await AddOn.find({
      restaurantId,
      isActive: true
    }).sort({ category: 1, name: 1 });

    res.json({
      restaurant: {
        id: restaurant._id,
        name: restaurant.restaurantName,
        owner: restaurant.ownerName,
        phone: restaurant.phone,
        address: restaurant.address
      },
      categories: categoriesWithItems,
      addOns
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching menu', error });
}
});

// Create order (customer)
router.post('/order', async (req: Request, res: Response) => {
try {
const {
restaurantId,
customerPhone,
customerName,
items,
notes
} = req.body;

    // Verify restaurant exists
    const restaurant = await User.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = await Promise.all(
      items.map(async (item: any) => {
        const menuItem = await MenuItem.findById(item.menuItemId);
        if (!menuItem) {
          throw new Error(`Menu item ${item.menuItemId} not found`);
        }

        let itemTotal = menuItem.price * item.quantity;

        // Add add-on prices
        const addOnDetails = await Promise.all(
          item.addOns?.map(async (addOnId: string) => {
            const addOn = await AddOn.findById(addOnId);
            if (!addOn) {
              throw new Error(`Add-on ${addOnId} not found`);
            }
            itemTotal += addOn.price * item.quantity;
            return {
              addOnId,
              addOnName: addOn.name,
              price: addOn.price
            };
          }) || []
        );

        subtotal += itemTotal;

        return {
          menuItemId: item.menuItemId,
          menuItemName: menuItem.name,
          quantity: item.quantity,
          basePrice: menuItem.price,
          addOns: addOnDetails,
          totalPrice: itemTotal
        };
      })
    );

    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const order = new Order({
      restaurantId,
      customerPhone,
      customerName,
      items: orderItems,
      subtotal,
      tax,
      total,
      notes
    });

    await order.save();

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: order._id,
        restaurantName: restaurant.restaurantName,
        customerPhone: order.customerPhone,
        customerName: order.customerName,
        items: order.items,
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        notes: order.notes,
        createdAt: order.createdAt
      }
    });

} catch (error) {
console.error('Order creation error:', error);
res.status(500).json({ message: 'Error creating order', error: error.message });
}
});

// Get order by ID (for customer confirmation)
router.get('/order/:orderId', async (req: Request, res: Response) => {
try {
const order = await Order.findById(req.params.orderId)
.populate('restaurantId', 'restaurantName phone address');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);

} catch (error) {
res.status(500).json({ message: 'Error fetching order', error });
}
});

export default router;

// src/routes/orders.ts - Admin order management
import { Router, Response } from 'express';
import { Order } from '../models/Order';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get all orders for restaurant
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const { page = 1, limit = 20, startDate, endDate } = req.query;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string)
        }
      };
    }

    const orders = await Order.find({
      restaurantId: req.user?.restaurantId,
      ...dateFilter
    })
    .sort({ createdAt: -1 })
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));

    const totalOrders = await Order.countDocuments({
      restaurantId: req.user?.restaurantId,
      ...dateFilter
    });

    res.json({
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(totalOrders / Number(limit)),
        totalOrders,
        limit: Number(limit)
      }
    });

} catch (error) {
res.status(500).json({ message: 'Error fetching orders', error });
}
});

// Get single order
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const order = await Order.findOne({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);

} catch (error) {
res.status(500).json({ message: 'Error fetching order', error });
}
});

// Delete order
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const order = await Order.findOneAndDelete({
\_id: req.params.id,
restaurantId: req.user?.restaurantId
});

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });

} catch (error) {
res.status(500).json({ message: 'Error deleting order', error });
}
});

export default router;

// src/routes/analytics.ts
import { Router, Response } from 'express';
import { Order } from '../models/Order';
import { MenuItem } from '../models/MenuItem';
import { Category } from '../models/Category';
import { authenticateToken } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Get analytics dashboard data
router.get('/dashboard', authenticateToken, async (req: AuthRequest, res: Response) => {
try {
const restaurantId = req.user?.restaurantId;

    // Date ranges
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Total orders and revenue
    const totalOrders = await Order.countDocuments({ restaurantId });
    const totalRevenue = await Order.aggregate([
      { $match: { restaurantId: restaurantId } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Today's stats
    const todayOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfToday }
    });
    const todayRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfToday } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Weekly stats
    const weeklyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfWeek }
    });
    const weeklyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfWeek } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Monthly stats
    const monthlyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfMonth }
    });
    const monthlyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Most popular items
    const popularItems = await Order.aggregate([
      { $match: { restaurantId } },
