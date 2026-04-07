import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Time "mo:core/Time";

actor {
  type Product = {
    name : Text;
    description : Text;
    pricePerKg : Nat;
    unit : Text;
  };

  type OrderItem = {
    productName : Text;
    quantity : Nat;
    price : Nat;
  };

  type Order = {
    customerName : Text;
    address : Text;
    phone : Text;
    items : [OrderItem];
    timestamp : Int;
  };

  module ProductModule {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  module OrderModule {
    public func compare(order1 : Order, order2 : Order) : Order.Order {
      Text.compare(order1.customerName, order2.customerName);
    };

    public func compareByName(order1 : Order, order2 : Order) : Order.Order {
      Text.compare(order1.customerName, order2.customerName);
    };
  };

  let products = [
    {
      name = "Almonds";
      description = "Premium quality almonds";
      pricePerKg = 700;
      unit = "kg";
    },
    {
      name = "Cashews";
      description = "Raw cashew nuts";
      pricePerKg = 800;
      unit = "kg";
    },
    {
      name = "Pistachios";
      description = "Shelled pistachios";
      pricePerKg = 1200;
      unit = "kg";
    },
    {
      name = "Walnuts";
      description = "Whole walnuts";
      pricePerKg = 1000;
      unit = "kg";
    },
    {
      name = "Raisins";
      description = "Dried raisins";
      pricePerKg = 400;
      unit = "kg";
    },
    {
      name = "Mixed Nuts";
      description = "Assorted nuts mix";
      pricePerKg = 900;
      unit = "kg";
    },
  ];

  let orders = List.empty<Order>();

  public query ({ caller }) func getProducts() : async [Product] {
    products.sort();
  };

  public shared ({ caller }) func placeOrder(customerName : Text, address : Text, phone : Text, items : [OrderItem]) : async () {
    let order : Order = {
      customerName;
      address;
      phone;
      items;
      timestamp = Time.now();
    };
    orders.add(order);
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.toArray().sort();
  };
};
