GENERIS VILLAS WEBSITE
======================

Upload everything in this folder to your web host, keeping the folders as they are:

  index.html               Homepage
  search.html              Search results (shortlet, rent and buy)
  property-rent.html       Property page for a yearly rental
  property-shortlet.html   Property page for a shortlet
  property-sale.html       Property page for a property for sale
  images/logo.png          Your logo
  css/responsive.css       Layout for phones, tablets and large screens
  js/site.js               Tabs, filters, photo zoom and the phone menu (no other code needed)

index.html is the page people see first when they visit your web address.


BEFORE YOU GO LIVE
------------------

1. WhatsApp number
   Every booking button opens WhatsApp with the placeholder number 2340000000000.
   Use Find and Replace in a text editor on all five .html files:
     find:     2340000000000
     replace:  your number in international format with no + or spaces,
               for example 2348012345678

2. Text in [square brackets]
   Prices, fees, descriptions, testimonials, your email address and similar
   details are marked like [PRICE] or [EMAIL ADDRESS]. Replace each one with
   the real details.

3. Photos
   Each grey "Property photo" box is a placeholder that looks like this:

     <div class="photo" style="width: 100%; aspect-ratio: 4 / 3; ...">Property photo</div>

   Put your photo in the images folder (for example images/lekki-2bed-1.jpg)
   and replace the whole <div ...>...</div> with:

     <img class="photo" src="images/lekki-2bed-1.jpg" alt="Living room of the 2 bedroom serviced apartment in Lekki Phase 1" style="width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block">

   The photo zoom keeps working with real photos.


GOOD TO KNOW
------------

- The site is responsive: tested at 360, 390, 768, 1024 and 1440 pixels wide.
  On phones the menu folds behind a menu button, search filters fold behind
  a Show filters button, and the booking panel moves up under the photos.

- The menu links Shortlet, Rent and Buy open search.html on the matching tab
  (search.html#shortlet, search.html#rent, search.html#buy).
- The search box and filters are a design: they switch tabs and show or hide
  listings by type, but they do not search a database. A web developer can
  connect them to your real listings later.
- There is one example page for each kind of property. For more properties,
  copy the matching property page, give it a new name and change the details.
