// V28: two kinds of business, two kinds of card.
//   product: sells things (property, furniture, raw materials)  -> listing cards: one featured listing, three compact rows.
//   service: sells expertise (construction, interiors, architects) -> profile cards: banner photo, name, tagline, three numbers.
// The first two entries of every category already exist in index.html (and feed the hero carousel); entries 3 and 4 are added here.
// All figures are sample content for the prototype. Every photo id is unique across the page.
export const businesses = [
  { kind: 'product', tags: ['Homebuyers', 'Investors', 'Developments'], listings: [
    { title: 'Residential developments', type: 'Project portfolio', badge: 'Prime pick', price: '₹1.2 cr', note: 'onwards', place: 'Salt Lake, Kolkata', specs: [['120', 'Homes'], ['2 to 4', 'BHK'], ['2027', 'Handover']], seller: 'Orchid Homes', posted: '2 days ago', photo: 'photo-1600585154340-be6161a56a0c' },
    { title: 'Commercial spaces', type: 'Property listing', badge: 'Ready to lease', price: '₹95 lakh', note: '', place: 'Rajarhat, Kolkata', specs: [['18,000', 'Sq ft'], ['Ready', 'To occupy'], ['Metro', 'Access']], seller: 'Basu & Rao', posted: '4 days ago', photo: 'photo-1486406146926-c627a92ad1ab' },
    { title: 'Courtyard residences', type: 'Project portfolio', badge: 'Newly listed', price: '₹1.05 cr', note: '', place: 'New Town, Kolkata', specs: [['64', 'Homes'], ['3', 'BHK'], ['3', 'Acres']], seller: 'Orchid Homes', posted: 'Today', photo: 'photo-1600607687939-ce8a6c25118c' },
    { title: 'Urban apartments', type: 'Project portfolio', badge: 'Few left', price: '₹62 lakh', note: '', place: 'Ballygunge, Kolkata', specs: [['1 to 3', 'BHK'], ['2027', 'Handover'], ['Metro', 'Nearby']], seller: 'Southern Arc', posted: '1 week ago', photo: 'photo-1600210492486-724fe5c67fb0' }
  ] },
  { kind: 'service', tags: ['Developers', 'Contractors', 'Execution'], listings: [
    { title: 'Structural construction', type: 'Service listing', firm: 'Rathi Structures', tagline: 'Frames, slabs and foundations built to code.', place: 'Kolkata', stats: [['4.8', 'Rating'], ['14 wks', 'Build time'], ['₹1,650', 'Per sq ft']] },
    { title: 'Turnkey execution', type: 'Project portfolio', firm: 'Meridian Build Co.', tagline: 'One team from drawings to handover.', place: 'Bengaluru', stats: [['4.7', 'Rating'], ['9 mths', 'Build time'], ['₹2,100', 'Per sq ft']] },
    { title: 'Renovation & fit-out', type: 'Service listing', firm: 'Brickwell Renovations', tagline: 'Refurbish homes and offices while they stay in use.', place: 'Mumbai', stats: [['4.9', 'Rating'], ['6 wks', 'Duration'], ['₹950', 'Per sq ft']], photo: 'photo-1504307651254-35680f356dfd' }
  ] },
  { kind: 'product', tags: ['Homeowners', 'Designers', 'Manufacturers'], listings: [
    { title: 'Modular seating', type: 'Product collection', badge: 'Best seller', price: '₹48,000', note: 'per set', place: 'Ships from Jaipur', specs: [['3', 'Seater'], ['12', 'Fabrics'], ['5 yr', 'Frame']], seller: 'Haveli Furnishers', posted: 'In stock' },
    { title: 'Dining collection', type: 'Product collection', badge: 'Made to order', price: '₹36,500', note: '', place: 'Ships from Saharanpur', specs: [['6', 'Seats'], ['Solid', 'Sheesham'], ['Assembled', 'On delivery']], seller: 'Oakline Studio', posted: '3 weeks ago' },
    { title: 'Office furniture', type: 'Product collection', badge: 'Bulk pricing', price: '₹14,200', note: 'per desk', place: 'Ships from Gurugram', specs: [['10+', 'Minimum'], ['120 cm', 'Width'], ['Height', 'Adjustable']], seller: 'Workgrid', posted: 'In stock', photo: 'photo-1497366754035-f200968a6e72' },
    { title: 'Lounge seating', type: 'Product collection', badge: 'In stock', price: '₹21,900', note: '', place: 'Ships from Bengaluru', specs: [['18', 'Colours'], ['Hotel', 'Grade'], ['2 yr', 'Warranty']], seller: 'Haveli Furnishers', posted: 'In stock', photo: 'photo-1555041469-a586c61ea9bc' }
  ] },
  { kind: 'service', tags: ['Homeowners', 'Businesses', 'Design services'], listings: [
    { title: 'Contemporary living', type: 'Portfolio project', firm: 'Studio Anantara', tagline: 'Living rooms with calm, layered materials.', place: 'Kolkata', stats: [['4.9', 'Rating'], ['14 wks', 'Duration'], ['₹1,800', 'Per sq ft']] },
    { title: 'Workspace interiors', type: 'Design service', firm: 'Plinth & Co.', tagline: 'Offices planned around how teams work.', place: 'Gurugram', stats: [['4.7', 'Rating'], ['10 wks', 'Duration'], ['₹1,450', 'Per sq ft']] },
    { title: 'Kitchen design', type: 'Portfolio project', firm: 'Hearth Kitchens', tagline: 'Modular kitchens fitted to your layout.', place: 'Hyderabad', stats: [['4.8', 'Rating'], ['5 wks', 'Duration'], ['₹85k', 'Per kitchen']], photo: 'photo-1556911220-bff31c812dba' }
  ] },
  { kind: 'product', tags: ['Builders', 'Architects', 'Specifications'], listings: [
    { title: 'Surface finishes', type: 'Material catalogue', badge: 'Samples on request', price: '₹1,450', note: 'per sheet', place: 'Ships from Ahmedabad', specs: [['200+', 'Finishes'], ['8 x 4', 'Feet'], ['20', 'Minimum']], seller: 'Veneer House', posted: 'In stock' },
    { title: 'Architectural panels', type: 'Product specification', badge: 'Fire rated', price: '₹3,900', note: 'per panel', place: 'Ships from Pune', specs: [['Fire', 'Rated'], ['Moisture', 'Proof'], ['Custom', 'Sizes']], seller: 'Paneline', posted: 'In stock' },
    { title: 'Timber & veneers', type: 'Material catalogue', badge: 'Graded stock', price: '₹2,150', note: 'per cu ft', place: 'Yard in Kolkata', specs: [['Kiln', 'Dried'], ['Teak', 'And sal'], ['Batch', 'Tested']], seller: 'Deccan Timber', posted: 'Restocked weekly', photo: 'photo-1518733057094-95b53143d2a7' },
    { title: 'Natural stone', type: 'Material catalogue', badge: 'Cut to size', price: '₹180', note: 'per sq ft', place: 'Quarry in Makrana', specs: [['12', 'Stones'], ['Cut', 'To size'], ['Yard', 'Visits']], seller: 'Makrana Stone Co.', posted: 'In stock', photo: 'photo-1600566753086-00f18fb6b3ea' }
  ] },
  { kind: 'service', tags: ['Developers', 'Homeowners', 'Planning'], listings: [
    { title: 'Residential planning', type: 'Professional service', firm: 'Atelier Dwara', tagline: 'Plans for plots, villas and apartment blocks.', place: 'Kolkata', stats: [['4.9', 'Rating'], ['8 wks', 'Approval'], ['₹120', 'Per sq ft']] },
    { title: 'Spatial consultation', type: 'Professional service', firm: 'Lumen Spatial', tagline: 'A second opinion before you commit.', place: 'Delhi', stats: [['4.8', 'Rating'], ['1 day', 'Visit'], ['₹15k', 'Per visit']] },
    { title: 'Concept architecture', type: 'Professional service', firm: 'Northlight Architects', tagline: 'Early designs that test an idea fast.', place: 'Chennai', stats: [['4.7', 'Rating'], ['2 wks', 'Turnaround'], ['₹60k', 'Per concept']], photo: 'photo-1503387762-592deb58ef4e' }
  ] }
];
