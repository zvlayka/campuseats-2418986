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