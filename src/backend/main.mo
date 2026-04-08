import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    pricePerKg : Nat;
    unit : Text;
    category : Text;
    imageEmoji : Text;
  };

  type OrderItem = {
    productName : Text;
    quantity : Nat;
    price : Nat;
  };

  type TrackingStatus = {
    #placed;
    #confirmed;
    #processing;
    #packed;
    #shipped;
    #outForDelivery;
    #delivered;
    #cancelled;
  };

  type TrackingUpdate = {
    status : TrackingStatus;
    message : Text;
    timestamp : Int;
  };

  type CustomerOrder = {
    id : Nat;
    customerName : Text;
    address : Text;
    phone : Text;
    email : Text;
    items : [OrderItem];
    totalAmount : Nat;
    paymentId : Text;
    timestamp : Int;
    var status : TrackingStatus;
    var trackingUpdates : [TrackingUpdate];
  };

  type PublicOrder = {
    id : Nat;
    customerName : Text;
    address : Text;
    phone : Text;
    email : Text;
    items : [OrderItem];
    totalAmount : Nat;
    paymentId : Text;
    timestamp : Int;
    status : TrackingStatus;
    trackingUpdates : [TrackingUpdate];
  };

  func statusToText(s : TrackingStatus) : Text {
    switch s {
      case (#placed) "Order Placed";
      case (#confirmed) "Order Confirmed";
      case (#processing) "Processing";
      case (#packed) "Packed";
      case (#shipped) "Shipped";
      case (#outForDelivery) "Out for Delivery";
      case (#delivered) "Delivered";
      case (#cancelled) "Cancelled";
    };
  };

  func toPublicOrder(o : CustomerOrder) : PublicOrder {
    {
      id = o.id;
      customerName = o.customerName;
      address = o.address;
      phone = o.phone;
      email = o.email;
      items = o.items;
      totalAmount = o.totalAmount;
      paymentId = o.paymentId;
      timestamp = o.timestamp;
      status = o.status;
      trackingUpdates = o.trackingUpdates;
    };
  };

  let products : [Product] = [
    { id = 1; name = "Almonds"; description = "Premium California almonds, rich in Vitamin E and healthy fats"; pricePerKg = 700; unit = "kg"; category = "Nuts"; imageEmoji = "🌰" },
    { id = 2; name = "Cashews"; description = "Creamy whole cashew nuts, naturally crunchy and delicious"; pricePerKg = 800; unit = "kg"; category = "Nuts"; imageEmoji = "🥜" },
    { id = 3; name = "Pistachios"; description = "Lightly salted shelled pistachios, high in protein"; pricePerKg = 1200; unit = "kg"; category = "Nuts"; imageEmoji = "🌿" },
    { id = 4; name = "Walnuts"; description = "Whole premium walnuts, excellent source of Omega-3"; pricePerKg = 1000; unit = "kg"; category = "Nuts"; imageEmoji = "🪨" },
    { id = 5; name = "Raisins"; description = "Juicy sun-dried golden raisins, naturally sweet"; pricePerKg = 400; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🍇" },
    { id = 6; name = "Mixed Nuts"; description = "Premium assorted nuts blend — almonds, cashews, walnuts and more"; pricePerKg = 900; unit = "kg"; category = "Mixes"; imageEmoji = "🥗" },
    { id = 7; name = "Dates"; description = "Soft Medjool dates, naturally sweet and energy-rich"; pricePerKg = 600; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🌴" },
    { id = 8; name = "Dried Figs"; description = "Sun-dried Turkish figs, packed with fibre and minerals"; pricePerKg = 550; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🫐" },
    { id = 9; name = "Dried Apricots"; description = "Soft unsulphured apricots, rich in iron and beta-carotene"; pricePerKg = 480; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🍑" },
    { id = 10; name = "Pine Nuts"; description = "Delicate Italian pine nuts, perfect for cooking and snacking"; pricePerKg = 2500; unit = "kg"; category = "Nuts"; imageEmoji = "🌲" },
    { id = 11; name = "Cranberries"; description = "Sweetened dried cranberries, tangy and antioxidant-rich"; pricePerKg = 650; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🍒" },
    { id = 12; name = "Macadamia Nuts"; description = "Buttery macadamia nuts from Hawaii, a luxury snack"; pricePerKg = 3200; unit = "kg"; category = "Nuts"; imageEmoji = "⚪" },
    { id = 13; name = "Brazil Nuts"; description = "Large Brazil nuts, exceptional source of selenium"; pricePerKg = 1400; unit = "kg"; category = "Nuts"; imageEmoji = "🟤" },
    { id = 14; name = "Hazelnuts"; description = "Roasted hazelnuts, perfect for baking and snacking"; pricePerKg = 900; unit = "kg"; category = "Nuts"; imageEmoji = "🌰" },
    { id = 15; name = "Peanuts"; description = "Roasted unsalted peanuts, protein-packed and affordable"; pricePerKg = 200; unit = "kg"; category = "Nuts"; imageEmoji = "🥜" },
    { id = 16; name = "Dried Mango"; description = "Chewy sun-dried mango slices, tropical and irresistible"; pricePerKg = 750; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🥭" },
    { id = 17; name = "Dried Blueberries"; description = "Sweetened dried blueberries, rich in antioxidants"; pricePerKg = 1100; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🫐" },
    { id = 18; name = "Sunflower Seeds"; description = "Hulled sunflower seeds, great for snacking and salads"; pricePerKg = 300; unit = "kg"; category = "Seeds"; imageEmoji = "🌻" },
    { id = 19; name = "Pumpkin Seeds"; description = "Raw pumpkin seeds (pepitas), high in magnesium and zinc"; pricePerKg = 450; unit = "kg"; category = "Seeds"; imageEmoji = "🎃" },
    { id = 20; name = "Chia Seeds"; description = "Organic chia seeds, loaded with Omega-3 and fibre"; pricePerKg = 800; unit = "kg"; category = "Seeds"; imageEmoji = "⚫" },
    { id = 21; name = "Flax Seeds"; description = "Cold-pressed golden flax seeds, excellent for digestion"; pricePerKg = 350; unit = "kg"; category = "Seeds"; imageEmoji = "🟡" },
    { id = 22; name = "Dried Coconut"; description = "Unsweetened desiccated coconut, versatile for cooking"; pricePerKg = 400; unit = "kg"; category = "Dried Fruits"; imageEmoji = "🥥" },
    { id = 23; name = "Pecan Nuts"; description = "Rich buttery pecans, perfect for pies and healthy snacking"; pricePerKg = 1800; unit = "kg"; category = "Nuts"; imageEmoji = "🌰" },
    { id = 24; name = "Trail Mix Premium"; description = "Our signature trail mix with 10+ nuts, seeds and dried fruits"; pricePerKg = 950; unit = "kg"; category = "Mixes"; imageEmoji = "🎒" },
  ];

  let orders = List.empty<CustomerOrder>();
  var nextOrderId : Nat = 1;

  public query func getProducts() : async [Product] {
    products.sort(func(a : Product, b : Product) : Order.Order { Nat.compare(a.id, b.id) });
  };

  public shared func placeOrder(
    customerName : Text,
    address : Text,
    phone : Text,
    email : Text,
    items : [OrderItem],
    totalAmount : Nat,
    paymentId : Text,
  ) : async Nat {
    let orderId = nextOrderId;
    nextOrderId += 1;
    let now = Time.now();
    let initialUpdate : TrackingUpdate = {
      status = #placed;
      message = "Your order has been placed successfully. Payment received.";
      timestamp = now;
    };
    let order : CustomerOrder = {
      id = orderId;
      customerName;
      address;
      phone;
      email;
      items;
      totalAmount;
      paymentId;
      timestamp = now;
      var status = #placed;
      var trackingUpdates = [initialUpdate];
    };
    orders.add(order);
    orderId;
  };

  public query func getAllOrders() : async [PublicOrder] {
    orders.toArray().map<CustomerOrder, PublicOrder>(toPublicOrder);
  };

  public query func getOrder(orderId : Nat) : async ?PublicOrder {
    switch (orders.find(func(o : CustomerOrder) : Bool { o.id == orderId })) {
      case (?o) ?toPublicOrder(o);
      case null null;
    };
  };

  public shared func updateOrderStatus(orderId : Nat, newStatus : TrackingStatus, message : Text) : async Bool {
    switch (orders.find(func(o : CustomerOrder) : Bool { o.id == orderId })) {
      case (?o) {
        o.status := newStatus;
        let update : TrackingUpdate = {
          status = newStatus;
          message;
          timestamp = Time.now();
        };
        o.trackingUpdates := o.trackingUpdates.concat([update]);
        true;
      };
      case null false;
    };
  };

  public query func getStatusText(status : TrackingStatus) : async Text {
    statusToText(status);
  };
};
