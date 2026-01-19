// Example icons (replace with your preferred ones)
import { RiDashboardLine, RiListOrdered } from "react-icons/ri";
import {
  MdOutlineInventory2,
  MdOutlineCategory,
  MdOutlinePeopleAlt,
  MdOutlineDiscount,
  MdOutlineSettings,
} from "react-icons/md";
import { AiOutlineProduct } from "react-icons/ai";
import { FaRegComments } from "react-icons/fa";
import { IoDocumentAttach } from "react-icons/io5";

// Pages
import Dashboard from "../pages/Dashboard";
import ProductList from "../pages/Product/ProductList";
import ProductsAdd from "../pages/Product/ProductsAdd";
import ProductEdit from "../pages/Product/ProductEdit";
import Warehouse from "../pages/Product/Warehouse";
import CategoryList from "../pages/Category/CategoryList";
import CategoryAdd from "../pages/Category/CategoryAdd";
import CategoryEdit from "../pages/Category/CategoryEdit";
import SubCategoryList from "../pages/SubCategory/SubCategoryList";
import SubCategoryAdd from "../pages/SubCategory/SubCategoryAdd";
import SubCategoryEdit from "../pages/SubCategory/SubCategoryEdit";
import OrderList from "../pages/Order/OrderList";
import OrderInvoice from "../pages/Order/OrderInvoice";
import OrderReturns from "../pages/Order/OrderReturns";
import Attributes from "../pages/Attributes/Attributes";
import AttributesAdd from "../pages/Attributes/AttributesAdd";
import Coupons from "../pages/Coupons/Coupons";
import CouponsAdd from "../pages/Coupons/CouponsAdd";
import ContactList from "../pages/Contact/ContactList";
import Roles from "../pages/Roles/Roles";
import RolesAdd from "../pages/Roles/RolesAdd";
import Customers from "../pages/Customers/Customers";
import CustomerDetails from "../pages/Customers/CustomerDetails";
import Profile from "../pages/Profile/Profile";
import ReviewList from "../pages/Reviews/ReviewList";
import ReviewAdd from "../pages/Reviews/ReviewAdd";
import AccountSettings from "../pages/Settings/Settings";
import Maintainance from "../pages/Maintainance";
import Error404 from "../pages/Errors/Error404";
import Login from "../pages/Auth/Login";

export const masterRoutes = [
  {
    path: "/",
    name: "Dashboard",
    icon: <RiDashboardLine />,
    isSidebarActive: true,
    element: <Dashboard />,
  },
  {
    path: "#",
    name: "Products",
    icon: <MdOutlineInventory2 />,
    isSidebarActive: true,
    submenu: [
      { path: "/product/list", name: "Product List", element: <ProductList /> },
      { path: "/product/add", name: "Add Product", element: <ProductsAdd /> },
      {
        path: "/product/:id/edit",
        name: "Edit Product",
        element: <ProductEdit />,
      },
      { path: "/product/warehouse", name: "Warehouse", element: <Warehouse /> },
    ],
  },
  {
    path: "#",
    name: "Categories",
    icon: <MdOutlineCategory />,
    isSidebarActive: true,
    submenu: [
      {
        path: "/category/list",
        name: "Category List",
        element: <CategoryList />,
      },
      { path: "/category/add", name: "Add Category", element: <CategoryAdd /> },
      {
        path: "/category/:id/edit",
        name: "Edit Category",
        element: <CategoryEdit />,
      },
      {
        path: "/subcategory/list",
        name: "Subcategory List",
        element: <SubCategoryList />,
      },
      {
        path: "/subcategory/add",
        name: "Add Subcategory",
        element: <SubCategoryAdd />,
      },
      {
        path: "/subcategory/:id/edit",
        name: "Edit Subcategory",
        element: <SubCategoryEdit />,
      },
    ],
  },
  {
    path: "#",
    name: "Orders",
    icon: <RiListOrdered />,
    isSidebarActive: true,
    submenu: [
      { path: "/orders/list", name: "Order List", element: <OrderList /> },
      {
        path: "/orders/invoices",
        name: "Order Invoice",
        element: <OrderInvoice />,
      },
      {
        path: "/orders/returns",
        name: "Order Returns",
        element: <OrderReturns />,
      },
    ],
  },
  {
    path: "#",
    name: "Attributes",
    icon: <AiOutlineProduct />,
    isSidebarActive: true,
    submenu: [
      {
        path: "/attributes/list",
        name: "Attributes List",
        element: <Attributes />,
      },
      {
        path: "/attributes/add",
        name: "Add Attribute",
        element: <AttributesAdd />,
      },
    ],
  },
  {
    path: "#",
    name: "Coupons",
    icon: <MdOutlineDiscount />,
    isSidebarActive: true,
    submenu: [
      { path: "/coupons/list", name: "Coupons List", element: <Coupons /> },
      { path: "/coupons/add", name: "Add Coupon", element: <CouponsAdd /> },
    ],
  },
  {
    path: "/contact/list",
    name: "Contacts",
    icon: <IoDocumentAttach />,
    element: <ContactList />,
    isSidebarActive: true,
  },
  {
    path: "#",
    name: "Roles",
    icon: <IoDocumentAttach />,
    isSidebarActive: true,
    submenu: [
      { path: "/role/list", name: "Roles List", element: <Roles /> },
      { path: "/role/add", name: "Add Role", element: <RolesAdd /> },
    ],
  },
  {
    path: "#",
    name: "Customers",
    icon: <MdOutlinePeopleAlt />,
    isSidebarActive: true,
    submenu: [
      { path: "/customer/list", name: "Customer List", element: <Customers /> },
      {
        path: "/customer/:id",
        name: "Customer Details",
        element: <CustomerDetails />,
      },
    ],
  },
  {
    path: "#",
    name: "Reviews",
    icon: <FaRegComments />,
    isSidebarActive: true,
    submenu: [
      { path: "/reviews/list", name: "Reviews List", element: <ReviewList /> },
      { path: "/reviews/add", name: "Add Reviews", element: <ReviewAdd /> },
    ],
  },
  {
    path: "/settings",
    name: "Settings",
    icon: <MdOutlineSettings />,
    element: <AccountSettings />,
    isSidebarActive: true,
  },
  {
    path: "/login",
    name: "Login",
    element: <Login />,
    isSidebarActive: false,
  },
  {
    path: "/u/:id",
    name: "User Profile",
    element: <Profile />,
    isSidebarActive: false,
  },
  {
    path: "/service-maintainance",
    name: "Maintainance",
    element: <Maintainance />,
    isSidebarActive: false,
  },
  {
    path: "/*",
    name: "404",
    element: <Error404 />,
    isSidebarActive: false,
  },
];
