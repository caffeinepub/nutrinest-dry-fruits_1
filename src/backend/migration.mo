import List "mo:core/List";
import Time "mo:core/Time";

module {
  // ── Old types (copied from .old/src/backend/main.mo) ──────────────────────

  type OldProduct = {
    name : Text;
    description : Text;
    pricePerKg : Nat;
    unit : Text;
  };

  type OldOrderItem = {
    productName : Text;
    quantity : Nat;
    price : Nat;
  };

  type OldOrder = {
    customerName : Text;
    address : Text;
    phone : Text;
    items : [OldOrderItem];
    timestamp : Int;
  };

  // ── New types (must match main.mo exactly) ─────────────────────────────────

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

  type OrderItem = {
    productName : Text;
    quantity : Nat;
    price : Nat;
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

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    pricePerKg : Nat;
    unit : Text;
    category : Text;
    imageEmoji : Text;
  };

  // ── Migration actor shapes ─────────────────────────────────────────────────

  type OldActor = {
    products : [OldProduct];
    orders : List.List<OldOrder>;
  };

  type NewActor = {
    products : [Product];
    orders : List.List<CustomerOrder>;
    nextOrderId : Nat;
  };

  // ── Migration function ─────────────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    // Products: old data is stale 6-item list; replace with the new full catalog.
    // We cannot use the actor-level literal here, so we define the new catalog inline.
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

    // Orders: migrate old orders, filling in defaults for new required fields.
    let newOrders = List.empty<CustomerOrder>();
    var idx : Nat = 1;
    for (old_order in old.orders.toArray().vals()) {
      let migratedItems : [OrderItem] = old_order.items.map<OldOrderItem, OrderItem>(
        func(i) { { productName = i.productName; quantity = i.quantity; price = i.price } }
      );
      let initialUpdate : TrackingUpdate = {
        status = #placed;
        message = "Order migrated from previous version.";
        timestamp = old_order.timestamp;
      };
      let newOrder : CustomerOrder = {
        id = idx;
        customerName = old_order.customerName;
        address = old_order.address;
        phone = old_order.phone;
        email = "";
        items = migratedItems;
        totalAmount = 0;
        paymentId = "";
        timestamp = old_order.timestamp;
        var status = #placed;
        var trackingUpdates = [initialUpdate];
      };
      newOrders.add(newOrder);
      idx += 1;
    };

    {
      products;
      orders = newOrders;
      nextOrderId = idx;
    };
  };
};
