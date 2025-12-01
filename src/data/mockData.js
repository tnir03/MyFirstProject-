// Mock data for the wedding planning app

export const weddingInfo = {
  coupleName: "Shani & Tal",
  weddingDate: "2026-06-15",
  venue: "The Garden Estate",
  totalBudget: 45000,
};

export const mockTasks = [
  // Venue Category
  { id: 1, title: "Book ceremony venue", category: "Venue", priority: "high", dueDate: "2024-12-15", completed: true },
  { id: 2, title: "Book reception venue", category: "Venue", priority: "high", dueDate: "2024-12-20", completed: true },
  { id: 3, title: "Confirm venue layout", category: "Venue", priority: "medium", dueDate: "2025-05-01", completed: false },
  { id: 4, title: "Schedule venue walkthrough", category: "Venue", priority: "low", dueDate: "2025-05-15", completed: false },
  
  // Catering Category
  { id: 5, title: "Book caterer", category: "Catering", priority: "high", dueDate: "2025-01-15", completed: true },
  { id: 6, title: "Menu tasting appointment", category: "Catering", priority: "medium", dueDate: "2025-03-01", completed: false },
  { id: 7, title: "Finalize menu selections", category: "Catering", priority: "high", dueDate: "2025-04-15", completed: false },
  { id: 8, title: "Confirm dietary restrictions with caterer", category: "Catering", priority: "medium", dueDate: "2025-05-20", completed: false },
  
  // Attire Category
  { id: 9, title: "Choose wedding dress", category: "Attire", priority: "high", dueDate: "2025-02-01", completed: true },
  { id: 10, title: "Book suit fitting", category: "Attire", priority: "high", dueDate: "2025-02-15", completed: false },
  { id: 11, title: "Final dress fitting", category: "Attire", priority: "high", dueDate: "2025-05-30", completed: false },
  { id: 12, title: "Pick up suits", category: "Attire", priority: "medium", dueDate: "2025-06-10", completed: false },
  
  // Photography Category
  { id: 13, title: "Book photographer", category: "Photography", priority: "high", dueDate: "2025-01-01", completed: true },
  { id: 14, title: "Engagement photoshoot", category: "Photography", priority: "low", dueDate: "2025-03-15", completed: true },
  { id: 15, title: "Create shot list", category: "Photography", priority: "medium", dueDate: "2025-05-25", completed: false },
  
  // Flowers Category
  { id: 16, title: "Meet with florist", category: "Flowers", priority: "medium", dueDate: "2025-02-01", completed: true },
  { id: 17, title: "Finalize bouquet design", category: "Flowers", priority: "medium", dueDate: "2025-04-01", completed: false },
  { id: 18, title: "Confirm centerpiece arrangements", category: "Flowers", priority: "medium", dueDate: "2025-05-01", completed: false },
  
  // Music & Entertainment
  { id: 19, title: "Book DJ/Band", category: "Entertainment", priority: "high", dueDate: "2025-01-20", completed: true },
  { id: 20, title: "Create playlist requests", category: "Entertainment", priority: "low", dueDate: "2025-05-15", completed: false },
  { id: 21, title: "Plan first dance", category: "Entertainment", priority: "medium", dueDate: "2025-05-01", completed: false },
  
  // Invitations
  { id: 22, title: "Design invitations", category: "Invitations", priority: "medium", dueDate: "2025-02-15", completed: true },
  { id: 23, title: "Send save-the-dates", category: "Invitations", priority: "high", dueDate: "2025-01-30", completed: true },
  { id: 24, title: "Send invitations", category: "Invitations", priority: "high", dueDate: "2025-04-01", completed: false },
  { id: 25, title: "Track RSVPs", category: "Invitations", priority: "high", dueDate: "2025-05-15", completed: false },
];

export const mockGuests = [
  // Family - Bride's Side
  { id: 1, name: "Robert Anderson", relationship: "Father of Bride", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "123 Oak Street, Boston, MA 02101", plusOne: null, tableAssignment: 1, arrived: true, giftAmount: 500 },
  { id: 2, name: "Linda Anderson", relationship: "Mother of Bride", rsvpStatus: "confirmed", mealPreference: "fish", dietaryRestrictions: "gluten-free", address: "123 Oak Street, Boston, MA 02101", plusOne: null, tableAssignment: 1, arrived: true, giftAmount: 0 },
  { id: 3, name: "Emily Anderson", relationship: "Sister of Bride", rsvpStatus: "confirmed", mealPreference: "vegetarian", dietaryRestrictions: "vegetarian", address: "456 Maple Ave, Cambridge, MA 02139", plusOne: "James Wilson", tableAssignment: 1, arrived: true, giftAmount: 250 },
  { id: 4, name: "Grandma Rose", relationship: "Grandmother", rsvpStatus: "confirmed", mealPreference: "chicken", dietaryRestrictions: "soft foods only", address: "789 Pine Road, Newton, MA 02458", plusOne: null, tableAssignment: 1, arrived: true, giftAmount: 300 },
  
  // Family - Groom's Side
  { id: 5, name: "David Mitchell", relationship: "Father of Groom", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "321 Elm Street, Brookline, MA 02445", plusOne: null, tableAssignment: 2, arrived: true, giftAmount: 600 },
  { id: 6, name: "Susan Mitchell", relationship: "Mother of Groom", rsvpStatus: "confirmed", mealPreference: "fish", dietaryRestrictions: "", address: "321 Elm Street, Brookline, MA 02445", plusOne: null, tableAssignment: 2, arrived: true, giftAmount: 0 },
  { id: 7, name: "Tom Mitchell", relationship: "Brother of Groom", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "555 Cedar Lane, Somerville, MA 02143", plusOne: "Rachel Green", tableAssignment: 2, arrived: true, giftAmount: 200 },
  { id: 8, name: "Aunt Patricia", relationship: "Aunt", rsvpStatus: "confirmed", mealPreference: "chicken", dietaryRestrictions: "dairy-free", address: "888 Birch Drive, Quincy, MA 02169", plusOne: "Uncle George", tableAssignment: 2, arrived: false, giftAmount: 150 },
  
  // Friends - Bride's Side
  { id: 9, name: "Jessica Taylor", relationship: "Maid of Honor", rsvpStatus: "confirmed", mealPreference: "vegetarian", dietaryRestrictions: "vegetarian", address: "100 Friend St, Boston, MA 02114", plusOne: "Mark Davis", tableAssignment: 3, arrived: true, giftAmount: 350 },
  { id: 10, name: "Amanda Chen", relationship: "Bridesmaid", rsvpStatus: "confirmed", mealPreference: "fish", dietaryRestrictions: "", address: "200 Friendship Ave, Cambridge, MA 02138", plusOne: null, tableAssignment: 3, arrived: true, giftAmount: 175 },
  { id: 11, name: "Nicole Brown", relationship: "Bridesmaid", rsvpStatus: "confirmed", mealPreference: "chicken", dietaryRestrictions: "", address: "300 Buddy Lane, Brookline, MA 02446", plusOne: "Chris Martin", tableAssignment: 3, arrived: true, giftAmount: 200 },
  { id: 12, name: "Sophie Williams", relationship: "College Friend", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "400 College Rd, Boston, MA 02115", plusOne: null, tableAssignment: 4, arrived: false, giftAmount: 100 },
  
  // Friends - Groom's Side
  { id: 13, name: "Ryan Johnson", relationship: "Best Man", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "500 Bros Way, Cambridge, MA 02140", plusOne: "Katie Smith", tableAssignment: 5, arrived: true, giftAmount: 300 },
  { id: 14, name: "Kevin Lee", relationship: "Groomsman", rsvpStatus: "confirmed", mealPreference: "chicken", dietaryRestrictions: "", address: "600 Guy Street, Somerville, MA 02144", plusOne: null, tableAssignment: 5, arrived: true, giftAmount: 150 },
  { id: 15, name: "Daniel Park", relationship: "Groomsman", rsvpStatus: "confirmed", mealPreference: "fish", dietaryRestrictions: "shellfish allergy", address: "700 Dude Ave, Boston, MA 02116", plusOne: "Lisa Wang", tableAssignment: 5, arrived: true, giftAmount: 225 },
  { id: 16, name: "Alex Turner", relationship: "Work Friend", rsvpStatus: "confirmed", mealPreference: "vegetarian", dietaryRestrictions: "vegan", address: "800 Office Park, Cambridge, MA 02141", plusOne: null, tableAssignment: 6, arrived: true, giftAmount: 100 },
  
  // Coworkers
  { id: 17, name: "Jennifer Lopez", relationship: "Coworker", rsvpStatus: "confirmed", mealPreference: "chicken", dietaryRestrictions: "", address: "901 Work Blvd, Boston, MA 02117", plusOne: "Ben Affleck", tableAssignment: 6, arrived: true, giftAmount: 150 },
  { id: 18, name: "Michael Scott", relationship: "Boss", rsvpStatus: "confirmed", mealPreference: "beef", dietaryRestrictions: "", address: "123 Paper St, Scranton, PA 18503", plusOne: null, tableAssignment: 6, arrived: false, giftAmount: 200 },
  
  // Declined
  { id: 19, name: "Sarah Connor", relationship: "Cousin", rsvpStatus: "declined", mealPreference: "", dietaryRestrictions: "", address: "Future Ave, Los Angeles, CA 90001", plusOne: null, tableAssignment: null, arrived: false, giftAmount: 75 },
  { id: 20, name: "John Wick", relationship: "Family Friend", rsvpStatus: "declined", mealPreference: "", dietaryRestrictions: "", address: "Continental Hotel, NYC, NY 10001", plusOne: null, tableAssignment: null, arrived: false, giftAmount: 100 },
  
  // Pending
  { id: 21, name: "Emma Watson", relationship: "College Friend", rsvpStatus: "pending", mealPreference: "", dietaryRestrictions: "", address: "Magic Lane, London, UK", plusOne: null, tableAssignment: null, arrived: false, giftAmount: 0 },
  { id: 22, name: "Chris Evans", relationship: "Neighbor", rsvpStatus: "pending", mealPreference: "", dietaryRestrictions: "", address: "Shield Ave, Boston, MA 02118", plusOne: null, tableAssignment: null, arrived: false, giftAmount: 0 },
];

export const mockTables = [
  { id: 1, name: "Family - Bride", capacity: 8, shape: "round" },
  { id: 2, name: "Family - Groom", capacity: 8, shape: "round" },
  { id: 3, name: "Bridal Party", capacity: 8, shape: "round" },
  { id: 4, name: "Friends 1", capacity: 8, shape: "round" },
  { id: 5, name: "Friends 2", capacity: 8, shape: "round" },
  { id: 6, name: "Colleagues", capacity: 8, shape: "round" },
  { id: 7, name: "Unassigned", capacity: 100, shape: "none" },
];

export const mockSuppliers = [
  {
    id: 1,
    name: "The Garden Estate",
    type: "Venue",
    contactPerson: "Margaret Thompson",
    phone: "(617) 555-0101",
    email: "events@gardenestate.com",
    website: "www.gardenestate.com",
    status: "booked",
    quotedPrice: 12000,
    notes: "Includes ceremony and reception spaces, parking for 100 cars",
    payments: [
      { id: 1, amount: 3000, date: "2024-10-15", method: "Credit Card", description: "Initial deposit (25%)" },
      { id: 2, amount: 3000, date: "2025-01-15", method: "Bank Transfer", description: "Second installment" },
    ],
  },
  {
    id: 2,
    name: "Savory Delights Catering",
    type: "Catering",
    contactPerson: "Chef Antonio Rossi",
    phone: "(617) 555-0202",
    email: "bookings@savorydelights.com",
    website: "www.savorydelights.com",
    status: "booked",
    quotedPrice: 8500,
    notes: "Price is per 80 guests, includes appetizers, main course, dessert, and service staff",
    payments: [
      { id: 1, amount: 2000, date: "2025-01-20", method: "Check", description: "Deposit" },
    ],
  },
  {
    id: 3,
    name: "Lens & Light Photography",
    type: "Photography",
    contactPerson: "David Chen",
    phone: "(617) 555-0303",
    email: "david@lensandlight.com",
    website: "www.lensandlight.com",
    status: "booked",
    quotedPrice: 4500,
    notes: "8 hours coverage, second shooter, engagement session included, 500+ edited photos",
    payments: [
      { id: 1, amount: 1500, date: "2024-12-01", method: "Credit Card", description: "Booking deposit" },
    ],
  },
  {
    id: 4,
    name: "Petal Perfect Florals",
    type: "Flowers",
    contactPerson: "Rose Martinez",
    phone: "(617) 555-0404",
    email: "roses@petalperfect.com",
    website: "www.petalperfect.com",
    status: "booked",
    quotedPrice: 3200,
    notes: "Bridal bouquet, 4 bridesmaid bouquets, boutonnieres, centerpieces for 6 tables",
    payments: [
      { id: 1, amount: 800, date: "2025-02-10", method: "Credit Card", description: "Deposit" },
    ],
  },
  {
    id: 5,
    name: "Groove Masters DJ",
    type: "Entertainment",
    contactPerson: "DJ Marcus",
    phone: "(617) 555-0505",
    email: "marcus@groovemasters.com",
    website: "www.groovemasters.com",
    status: "booked",
    quotedPrice: 1800,
    notes: "6 hours, includes sound system, lighting, MC services",
    payments: [
      { id: 1, amount: 500, date: "2025-01-25", method: "Venmo", description: "Deposit" },
    ],
  },
  {
    id: 6,
    name: "Sweet Celebrations Bakery",
    type: "Cake",
    contactPerson: "Emma Baker",
    phone: "(617) 555-0606",
    email: "orders@sweetcelebrations.com",
    website: "www.sweetcelebrations.com",
    status: "booked",
    quotedPrice: 850,
    notes: "3-tier vanilla and chocolate marble cake, fresh flowers decoration",
    payments: [],
  },
  {
    id: 7,
    name: "Luxe Limousine",
    type: "Transportation",
    contactPerson: "James Driver",
    phone: "(617) 555-0707",
    email: "bookings@luxelimo.com",
    website: "www.luxelimo.com",
    status: "contacted",
    quotedPrice: 600,
    notes: "Vintage Rolls Royce for bride, shuttle bus for guests from hotel",
    payments: [],
  },
  {
    id: 8,
    name: "Elegant Invites",
    type: "Stationery",
    contactPerson: "Grace Kim",
    phone: "(617) 555-0808",
    email: "grace@elegantinvites.com",
    website: "www.elegantinvites.com",
    status: "booked",
    quotedPrice: 450,
    notes: "100 invitations with envelopes, RSVP cards, thank you cards",
    payments: [
      { id: 1, amount: 450, date: "2025-02-01", method: "Credit Card", description: "Full payment" },
    ],
  },
];

export const budgetCategories = [
  { name: "Venue", allocated: 12000, color: "#627562" },
  { name: "Catering", allocated: 8500, color: "#7d917d" },
  { name: "Photography", allocated: 4500, color: "#a3b2a3" },
  { name: "Flowers", allocated: 3200, color: "#d48a6c" },
  { name: "Entertainment", allocated: 1800, color: "#e1a78f" },
  { name: "Cake", allocated: 850, color: "#bea67a" },
  { name: "Transportation", allocated: 600, color: "#ccbc96" },
  { name: "Stationery", allocated: 450, color: "#ddd3b8" },
  { name: "Attire", allocated: 5000, color: "#ecc5b5" },
  { name: "Decorations", allocated: 2000, color: "#c7d0c7" },
  { name: "Miscellaneous", allocated: 3000, color: "#ebe5d5" },
  { name: "Contingency", allocated: 2100, color: "#f4dcd3" },
];

export const taskCategories = [
  "Venue",
  "Catering", 
  "Attire",
  "Photography",
  "Flowers",
  "Entertainment",
  "Invitations",
  "Decorations",
  "Transportation",
  "Other"
];

export const supplierTypes = [
  "Venue",
  "Catering",
  "Photography",
  "Videography",
  "Flowers",
  "Entertainment",
  "Cake",
  "Transportation",
  "Stationery",
  "Hair & Makeup",
  "Rentals",
  "Other"
];

export const mealOptions = ["beef", "chicken", "fish", "vegetarian", "vegan", "kids"];

export const relationshipTypes = [
  "Father of Bride",
  "Mother of Bride",
  "Father of Groom",
  "Mother of Groom",
  "Sibling",
  "Grandparent",
  "Aunt/Uncle",
  "Cousin",
  "Maid of Honor",
  "Best Man",
  "Bridesmaid",
  "Groomsman",
  "College Friend",
  "Work Friend",
  "Coworker",
  "Neighbor",
  "Family Friend",
  "Other"
];

