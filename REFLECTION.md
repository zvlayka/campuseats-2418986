# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

- Imperatively: I write every step myself, like creating elements, setting their text and adding or removing them when something changes
- Declaratively: I describe what the UI should look like for the current data

2. Why must a component name start with a capital letter?

- To tell the difference

3. What does a fragment <>...</> do, and why not just use a <div>?

- Fragment: Lets a component return several elements together without adding an extra element to the page
- <div>: Would add an unnecessary wrapper 

4. Name one benefit of splitting the UI into small components.

- Can be reused

# Week 6 reflection

Answer each question in 4–8 sentences, in your own words.

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

- When I click the Place order button, CheckoutForm checks the form and calls onPlaceOrder, which is connected to handlePlaceOrder in CartPage.jsx. Then, handlePlaceOrder calls placeOrders in services/orders.js to save the orders in Firestore. It groups the cart items by vendorId and creates one order for each vendor. After the orders are saved, CartPage calls clearCart() and sends me to the Orders page. I don't need to call setOrders myself because Firestore updates the order list automatically whenever there are changes.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

- Orders is a top-level collection because it makes it easier to get all the orders from one student using their studentUid. Each order also saves the vendor name, item name and price instead of only storing IDs because the shop might change the item name or price in the future. 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- My personal feature is the dietary tags and filter. The tags are stored in each menu document under vendors/{vendorId}/menu/{itemId} in a field called tags. The tags are saved as an array of strings, for example "Halal" and "Spicy". When I select the tags, VendorPage passes them to useMenuByTags, which calls subscribeToMenuByTags in services/vendors.js. 
- The line of code that reads it is: where('tags', 'array-contains-any', tags.slice(0, 10))

Bug I hit this week: 
- When I first clicked Load demo data on the /seed page, it showed an error saying "Missing or insufficient permissions"

# Week 7 reflection

Answer each question in 4–8 sentences, in your own words.

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

    match /menu/{itemId} {
      allow read: if true;
      allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
    }

- The first line means this rule applies to every menu item under a vendor. 
- allow read: if true means anyone can view the menu, even if they haven't logged in. 
- allow write means only admins or the shop owner can add, edit or delete menu items, including the price and tags. 
- The condition start from isAdmin() is where the condition stop everyone else

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

- users: The user themselves and admins can read the user information. Users can create their own student account and update their profile, but they cannot change their role. Only admins can change roles or delete users.
- vendors: Everyone can see approved shops. Owners can update their shop details but cannot change the owner or approval status. Admins can do everything.
- menu: Everyone can view the menu. Only the shop owner and admins can add, edit or delete menu items.
- orders: The student who made the order, the shop owner and admins can read the orders. Students can create their own orders. Shop owners can update the order status, while students can only change the pickup time or cancel an order that is still Received.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

- It only hides things on the website. A student can still open the browser console and try to change the menu price directly. The real protection comes from firestore.rules because Firestore checks every request before allowing someone to change the data. 

# Week 8 reflection

Answer each question in 4–8 sentences, in your own words.

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

- validation.test.js checks if the checkout form works properly. It catches bugs like missing fields not showing errors or wrong pickup times being accepted.
- MenuItemCard.test.jsx checks if the price is correct, the Add to cart button works, and sold out items cannot be added. It catches bugs where students can still add sold out food to their cart.
- ProtectedRoute.test.jsx checks if guests are sent to the login page and logged in users can access the orders page. It catches bugs where users who are not logged in can still enter the orders page.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

- I was already logged in to Firebase, so I started by running firebase init hosting. I selected my project campuseats-2418986, set the public folder to dist, and chose Yes for single-page app. After that, I checked my firebase.json, added the deploy script and ran npm run deploy. My live website is https://campuseats-2418986.web.app . 
- One problem I faced was when I tried to Continue with Google on my phone, it showed an error saying "Unable to process request due to missing initial state". So I fixed it by changing the URL to the correct one.

3. One decision from Weeks 5–8 you would make differently now, and why.

- What I would change is how I made the dietary filter in Week 6. For example, if a student selects Vegetarian and Dairy free, I wanted the filter to only show food that matches BOTH tags. But my filter was showing food that matched either one of the tags. So, in Week 8, I added another function called filterByAllTags to fix this problem. 
- If I could do it again, I would plan how the filter should work first